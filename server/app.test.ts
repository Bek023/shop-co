// @vitest-environment node
import { createApp } from './app.ts';
import { openDatabase } from './db.ts';
import { HttpError } from './errors.ts';
import { json, readJson } from './router.ts';
import type { Route } from './router.ts';

const routes: Route[] = [
  {
    method: 'GET',
    path: '/api/things/:id/parts/:part',
    handler: ({ params, url, ip }) =>
      json({ ...params, q: url.searchParams.get('q'), ip }),
  },
  {
    method: 'POST',
    path: '/api/echo',
    handler: async (ctx) => json(await readJson(ctx), 201),
  },
  {
    method: 'GET',
    path: '/api/teapot',
    handler: () => {
      throw new HttpError(418, 'teapot');
    },
  },
  {
    method: 'GET',
    path: '/api/broken',
    handler: async () => {
      throw new Error('secret detail');
    },
  },
];
const open = () => createApp({ db: openDatabase(':memory:'), routes });
const url = (path: string) => `http://localhost${path}`;
const post = (body: string, type = 'application/json') =>
  new Request(url('/api/echo'), {
    method: 'POST',
    headers: { 'content-type': type },
    body,
  });

afterEach(() => vi.restoreAllMocks());

test('answers the health check with safe headers', async () => {
  const response = await open()(new Request(url('/api/health')), '1.1.1.1');
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ ok: true });
  expect(response.headers.get('content-type')).toContain('application/json');
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(response.headers.get('x-content-type-options')).toBe('nosniff');
});

test('reads the parameters, the query and the address', async () => {
  const path = '/api/things/a%20b/parts/2?q=x';
  const response = await open()(new Request(url(path)), '1.1.1.1');
  expect(await response.json()).toEqual({ id: 'a b', part: '2', q: 'x', ip: '1.1.1.1' });
});

test('names unknown paths and methods', async () => {
  const handle = open();
  for (const path of ['/api/nothing', '/api/things/1', '/api/things/%E0%A4%A/parts/1']) {
    const response = await handle(new Request(url(path)), '');
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: 'not-found' });
  }
  const wrong = await handle(new Request(url('/api/echo')), '');
  expect(wrong.status).toBe(405);
  expect(await wrong.json()).toEqual({ error: 'method-not-allowed' });
});

test('accepts only a JSON object of a fair size', async () => {
  const handle = open();
  const good = await handle(post('{"a":1}', 'application/json; charset=utf-8'), '');
  expect(good.status).toBe(201);
  expect(await good.json()).toEqual({ a: 1 });
  const cases: [Request, number, string][] = [
    [post('{"a":1}', 'text/plain'), 415, 'json-required'],
    [post('{"a":'), 400, 'bad-json'],
    [post('[1]'), 400, 'bad-json'],
    [post('null'), 400, 'bad-json'],
    [post(JSON.stringify({ a: 'x'.repeat(70000) })), 413, 'too-large'],
  ];
  for (const [request, status, error] of cases) {
    const response = await handle(request, '');
    expect(response.status).toBe(status);
    expect(await response.json()).toEqual({ error });
  }
});

test('hides the details of an unexpected error', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  const handle = open();
  const known = await handle(new Request(url('/api/teapot')), '');
  expect([known.status, await known.json()]).toEqual([418, { error: 'teapot' }]);
  expect(log).not.toHaveBeenCalled();
  const unknown = await handle(new Request(url('/api/broken')), '');
  expect([unknown.status, await unknown.json()]).toEqual([
    500,
    { error: 'server-error' },
  ]);
  expect(log).toHaveBeenCalled();
});

test('creates the tables once and checks the links between them', () => {
  const db = openDatabase(':memory:');
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
    .all()
    .map((row) => row.name);
  expect(tables).toEqual([
    'order_lines',
    'orders',
    'products',
    'reviews',
    'sessions',
    'users',
  ]);
  expect(() =>
    db
      .prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
      .run('t', 'nobody', 1),
  ).toThrow(/FOREIGN KEY/);
});
