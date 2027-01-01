import type { DatabaseSync } from 'node:sqlite';

import { HttpError } from './errors.ts';

export const MAX_BODY_BYTES = 64 * 1024;

export interface Context {
  request: Request;
  url: URL;
  params: Record<string, string>;
  ip: string;
  db: DatabaseSync;
  now: () => number;
  secure: boolean;
  responseHeaders: Headers;
}

export interface Route {
  method: 'GET' | 'POST';
  path: string;
  handler: (ctx: Context) => Response | Promise<Response>;
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export async function readJson(ctx: Context): Promise<Record<string, unknown>> {
  const text = await ctx.request.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) throw new HttpError(413, 'too-large');
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'bad-json');
  }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new HttpError(400, 'bad-json');
  }
  return value as Record<string, unknown>;
}

export function matchPath(
  pattern: string,
  pathname: string,
): Record<string, string> | null {
  const parts = pattern.split('/');
  const values = pathname.split('/');
  if (parts.length !== values.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i] as string;
    const value = values[i] as string;
    if (part.startsWith(':')) {
      const name = part.slice(1);
      if (name === '') return null;
      let decoded: string;
      try {
        decoded = decodeURIComponent(value);
      } catch {
        return null;
      }
      if (decoded === '') return null;
      params[name] = decoded;
    } else if (part !== value) {
      return null;
    }
  }
  return params;
}
