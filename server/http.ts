import { createServer as createHttpServer } from 'node:http';
import type { IncomingMessage, Server, ServerResponse } from 'node:http';

import { MAX_BODY_BYTES } from './router.ts';
import type { Handle } from './app.ts';

function tooLarge(response: ServerResponse): void {
  response.writeHead(413, {
    'content-type': 'application/json; charset=utf-8',
    connection: 'close',
  });
  response.end('{"error":"too-large"}');
}

function fail(response: ServerResponse): void {
  if (response.headersSent) {
    response.end();
    return;
  }
  response.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
  response.end('{"error":"server-error"}');
}

function collectBody(request: IncomingMessage): Promise<Buffer | null> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    let stopped = false;
    request.on('data', (chunk: Buffer) => {
      if (stopped) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        stopped = true;
        request.resume();
        reject(null);
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => resolve(Buffer.concat(chunks)));
    request.on('error', (error: Error) => reject(error));
    request.on('aborted', () => reject(new Error('aborted')));
  });
}

async function serve(
  request: IncomingMessage,
  response: ServerResponse,
  handle: Handle,
): Promise<void> {
  let body: Buffer;
  try {
    const collected = await collectBody(request);
    body = collected ?? Buffer.alloc(0);
  } catch (error) {
    if (error === null) {
      tooLarge(response);
      return;
    }
    if (request.destroyed || response.destroyed) return;
    console.error(error);
    fail(response);
    return;
  }
  const method = request.method ?? 'GET';
  const headers = new Headers();
  for (const [name, value] of Object.entries(request.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(name, item);
    } else {
      headers.set(name, value);
    }
  }
  const init: RequestInit = { method, headers };
  if (method !== 'GET' && method !== 'HEAD') init.body = body;
  try {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const native = new Request(url, init);
    const answer = await handle(native, request.socket.remoteAddress ?? '');
    const outHeaders: Record<string, string | string[]> = {};
    answer.headers.forEach((value, name) => {
      outHeaders[name] = value;
    });
    const cookies = answer.headers.getSetCookie();
    if (cookies.length > 0) outHeaders['set-cookie'] = cookies;
    const text = await answer.text();
    response.writeHead(answer.status, outHeaders);
    response.end(text);
  } catch (error) {
    console.error(error);
    fail(response);
  }
}

export function createServer(handle: Handle): Server {
  return createHttpServer((request, response) => {
    void serve(request, response, handle).catch((error: unknown) => {
      console.error(error);
      fail(response);
    });
  });
}
