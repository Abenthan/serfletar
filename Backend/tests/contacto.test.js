import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../dist/app.js';

async function withServer(run) {
  const app = createApp();
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  try {
    return await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('POST /api/contactos sin datos devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/contactos`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(response.status, 400);
    const body = await response.json();
    assert.equal(body.error, 'bad_request');
  });
});

test('GET /api/config expone la site key de Turnstile', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/config`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.ok('turnstileSiteKey' in body);
  });
});

