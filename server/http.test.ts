// @vitest-environment node
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createServer } from './http.ts';

let server: Server;
let base = '';
const handle = vi.fn(async (request: Request, ip: string) => {
  const body = request.method === 'POST' ? await request.text() : '';
  const headers = new Headers({ 'content-type': 'application/json' });
  headers.append('set-cookie', 'a=1; HttpOnly');
  headers.append('set-cookie', 'b=2; HttpOnly');
  const { pathname, search } = new URL(request.url);
  return new Response(
    JSON.stringify({
      method: request.method,
      path: pathname + search,
      cookie: request.headers.get('cookie'),
      body,
      ip: ip !== '',
    }),
    { status: 201, headers },
  );
});

beforeAll(async () => {
  server = createServer(handle);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => new Promise((resolve) => server.close(resolve)));
beforeEach(() => {
  handle.mockClear();
});

test('passes the request and the answer through', async () => {
  const response = await fetch(`${base}/api/x?y=1`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: 'sid=abc' },
    body: '{"name":"Zoë"}',
  });
  expect(response.status).toBe(201);
  expect(response.headers.getSetCookie()).toEqual(['a=1; HttpOnly', 'b=2; HttpOnly']);
  expect(await response.json()).toEqual({
    method: 'POST',
    path: '/api/x?y=1',
    cookie: 'sid=abc',
    body: '{"name":"Zoë"}',
    ip: true,
  });
});

test('stops a body that is too large before the handler', async () => {
  const response = await fetch(`${base}/api/x`, {
    method: 'POST',
    body: 'x'.repeat(200000),
  });
  expect(response.status).toBe(413);
  expect(await response.json()).toEqual({ error: 'too-large' });
  expect(handle).not.toHaveBeenCalled();
});

test('answers 500 when the handler fails and keeps working', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  handle.mockRejectedValueOnce(new Error('secret detail'));
  const failed = await fetch(`${base}/api/x`);
  expect(failed.status).toBe(500);
  expect(await failed.json()).toEqual({ error: 'server-error' });
  expect((await fetch(`${base}/api/x`)).status).toBe(201);
  log.mockRestore();
});
