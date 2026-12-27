import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import handler from '../api/handler.js';

test('Vercel adapter routes pages, assets and APIs', async () => {
  const server = http.createServer(handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    const page = await fetch(base + '/api/handler?__path=features');
    assert.equal(page.status, 200);
    assert.match(await page.text(), /<!doctype html>/i);
    const asset = await fetch(base + '/api/handler?__path=app.css');
    assert.equal(asset.status, 200);
    assert.match(asset.headers.get('content-type'), /text\/css/);
    const api = await fetch(base + '/api/handler?__path=api%2Fconfig');
    assert.equal(api.status, 200);
    assert.equal((await api.json()).preview, true);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
