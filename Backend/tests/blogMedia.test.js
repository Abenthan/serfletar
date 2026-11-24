import { test } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { createApp } from '../dist/app.js';
import { env } from '../dist/config/env.js';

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

function authCookie() {
  const token = jwt.sign(
    {
      sub: '00000000-0000-0000-0000-000000000000',
      email: 'admin@serfletar.com',
      rol: 'admin',
    },
    env.JWT_SECRET,
    { expiresIn: '1h' },
  );
  return `admin_token=${token}`;
}

const validKey = '00000000-0000-0000-0000-000000000000.webp';

function pngForm(extra = {}) {
  const form = new FormData();
  form.append(
    'imagenes',
    new Blob(
      [Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.from('datos')])],
      { type: 'image/png' },
    ),
    'prueba.png',
  );
  for (const [key, value] of Object.entries(extra)) form.append(key, value);
  return form;
}

test('GET /media/:key con clave invalida devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/media/no-es-una-clave`);
    assert.equal(response.status, 400);
  });
});

test('GET /api/admin/media sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/media`);
    assert.equal(response.status, 401);
  });
});

test('POST /api/admin/media sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/media`, {
      method: 'POST',
      body: pngForm(),
    });
    assert.equal(response.status, 401);
  });
});

test('DELETE /api/admin/media/:key sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/media/${validKey}`, { method: 'DELETE' });
    assert.equal(response.status, 401);
  });
});

test('POST /api/admin/media sin imagenes devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/media`, {
      method: 'POST',
      headers: { cookie: authCookie() },
    });
    assert.equal(response.status, 400);
  });
});

test('POST /api/admin/media rechaza un MIME no permitido', async () => {
  await withServer(async (base) => {
    const form = new FormData();
    form.append('imagenes', new Blob(['texto'], { type: 'text/plain' }), 'prueba.txt');
    const response = await fetch(`${base}/api/admin/media`, {
      method: 'POST',
      headers: { cookie: authCookie() },
      body: form,
    });
    assert.equal(response.status, 400);
  });
});

test('POST /api/admin/media rechaza metadatos que no son JSON', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/media`, {
      method: 'POST',
      headers: { cookie: authCookie() },
      body: pngForm({ meta: 'no-es-json' }),
    });
    assert.equal(response.status, 400);
  });
});
