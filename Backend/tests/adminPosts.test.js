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

test('GET /api/admin/posts sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts`);
    assert.equal(response.status, 401);
  });
});

test('GET /api/admin/session sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/session`);
    assert.equal(response.status, 401);
  });
});

test('POST /api/admin/posts sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts`, { method: 'POST' });
    assert.equal(response.status, 401);
  });
});

test('PUT /api/admin/posts/:slug sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts/ejemplo`, { method: 'PUT' });
    assert.equal(response.status, 401);
  });
});

test('DELETE /api/admin/posts/:slug sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts/ejemplo`, { method: 'DELETE' });
    assert.equal(response.status, 401);
  });
});

test('GET /api/admin/session con token valido devuelve 200', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/session`, {
      headers: { cookie: authCookie() },
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
  });
});

test('POST /api/admin/posts con sesion y sin contenido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts`, {
      method: 'POST',
      headers: { cookie: authCookie() },
    });
    assert.equal(response.status, 400);
  });
});

test('POST /api/admin/posts con frontmatter incompleto devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie: authCookie() },
      body: JSON.stringify({
        status: 'draft',
        body_md: '---\ntitle: "Sin slug"\n---\n\nContenido de prueba.',
      }),
    });
    assert.equal(response.status, 400);
  });
});

test('POST /api/admin/posts con servicio desconocido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/posts`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', cookie: authCookie() },
      body: JSON.stringify({
        status: 'draft',
        body_md: '---\ntitle: "Prueba"\nslug: "prueba"\nservicio: "dta-otm"\n---\n\nContenido de prueba.',
      }),
    });
    assert.equal(response.status, 400);
    const body = await response.json();
    assert.ok(body.details?.fieldErrors?.servicio);
  });
});

test('POST /api/admin/logout limpia la cookie de sesion', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/logout`, { method: 'POST' });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('set-cookie') ?? '', /admin_token=/);
  });
});
