import type { DatabaseSync } from 'node:sqlite';

import { HttpError } from './errors.ts';
import { json, matchPath } from './router.ts';
import type { Context, Route } from './router.ts';

export interface AppOptions {
  db: DatabaseSync;
  now?: () => number;
  secure?: boolean;
  routes?: Route[];
}

export type Handle = (request: Request, ip: string) => Promise<Response>;

export function createApp(options: AppOptions): Handle {
  const now = options.now ?? Date.now;
  const secure = options.secure ?? false;
  const routes: Route[] = [
    { method: 'GET', path: '/api/health', handler: () => json({ ok: true }) },
    ...(options.routes ?? []),
  ];

  return async (request: Request, ip: string) => {
    const url = new URL(request.url);
    const responseHeaders = new Headers();
    const ctx: Context = {
      request,
      url,
      params: {},
      ip,
      db: options.db,
      now,
      secure,
      responseHeaders,
    };
    let response: Response;
    try {
      let matched: Route | null = null;
      let pathMatched = false;
      for (const route of routes) {
        const params = matchPath(route.path, url.pathname);
        if (params === null) continue;
        pathMatched = true;
        if (route.method === request.method) {
          matched = route;
          break;
        }
      }
      if (matched === null) {
        const status = pathMatched ? 405 : 404;
        const code = pathMatched ? 'method-not-allowed' : 'not-found';
        throw new HttpError(status, code);
      }
      if (request.method !== 'GET') {
        const type = (request.headers.get('content-type') ?? '')
          .split(';')[0]!
          .trim()
          .toLowerCase();
        if (type !== 'application/json') throw new HttpError(415, 'json-required');
      }
      ctx.params = matchPath(matched.path, url.pathname) ?? {};
      response = await matched.handler(ctx);
    } catch (error) {
      if (error instanceof HttpError) {
        response = json({ error: error.code }, error.status);
      } else {
        console.error(error);
        response = json({ error: 'server-error' }, 500);
      }
    }
    for (const [name, value] of responseHeaders) {
      if (name === 'set-cookie') continue;
      response.headers.set(name, value);
    }
    for (const cookie of responseHeaders.getSetCookie())
      response.headers.append('set-cookie', cookie);
    response.headers.set('cache-control', 'no-store');
    response.headers.set('x-content-type-options', 'nosniff');
    return response;
  };
}
