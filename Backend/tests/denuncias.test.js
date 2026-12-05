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

function reporteValido(extra = {}) {
  const values = {
    tipo: 'Presunta irregularidad operativa',
    descripcion: 'Descripcion del reporte con mas de veinte caracteres para la prueba.',
    anonimo: 'true',
    consentimiento: 'true',
    website: '',
    turnstileToken: '',
    ...extra,
  };
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.append(key, value);
  return form;
}

test('POST /api/denuncias sin datos devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/denuncias`, { method: 'POST' });
    assert.equal(response.status, 400);
    const body = await response.json();
    assert.equal(body.error, 'bad_request');
  });
});

test('POST /api/denuncias sin consentimiento devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/denuncias`, {
      method: 'POST',
      body: reporteValido({ consentimiento: 'false' }),
    });
    assert.equal(response.status, 400);
  });
});

test('POST /api/denuncias con honeypot no radica', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/denuncias`, {
      method: 'POST',
      body: reporteValido({ website: 'http://spam.example' }),
    });
    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.equal(body.radicado, null);
  });
});

test('POST /api/denuncias rechaza un adjunto con MIME no permitido', async () => {
  await withServer(async (base) => {
    const form = reporteValido();
    form.append(
      'archivos',
      new Blob(['contenido'], { type: 'application/x-msdownload' }),
      'evidencia.exe',
    );
    const response = await fetch(`${base}/api/denuncias`, { method: 'POST', body: form });
    assert.equal(response.status, 400);
  });
});

test('GET /api/denuncias/:radicado con formato invalido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/denuncias/no-es-un-radicado`);
    assert.equal(response.status, 400);
  });
});

test('GET /sitemap.xml incluye /denuncias y las rutas legales', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/sitemap.xml`);
    const text = await response.text();
    assert.match(text, /<loc>[^<]*\/denuncias<\/loc>/);
    assert.match(text, /<loc>[^<]*\/legal\/sarlaft<\/loc>/);
    assert.match(text, /<loc>[^<]*\/legal\/codigo-de-etica<\/loc>/);
    assert.match(text, /<loc>[^<]*\/legal\/politica-de-tratamiento-de-datos<\/loc>/);
  });
});

test('GET /api/admin/denuncias sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias`);
    assert.equal(response.status, 401);
  });
});

test('PATCH /api/admin/denuncias/:id/estado sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias/00000000-0000-0000-0000-000000000000/estado`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ estado: 'cerrado' }),
    });
    assert.equal(response.status, 401);
  });
});

test('POST /api/admin/denuncias/:id/anonimizar sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias/00000000-0000-0000-0000-000000000000/anonimizar`, {
      method: 'POST',
    });
    assert.equal(response.status, 401);
  });
});

test('GET /api/admin/denuncias/:id/adjuntos/:key sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(
      `${base}/api/admin/denuncias/00000000-0000-0000-0000-000000000000/adjuntos/00000000-0000-0000-0000-000000000000`,
    );
    assert.equal(response.status, 401);
  });
});

test('GET /api/admin/contactos sin sesion devuelve 401', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/contactos`);
    assert.equal(response.status, 401);
  });
});

test('GET /api/admin/denuncias con filtro invalido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias?estado=inexistente`, {
      headers: { cookie: authCookie() },
    });
    assert.equal(response.status, 400);
  });
});

test('PATCH /api/admin/denuncias/:id/estado con id invalido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias/no-es-uuid/estado`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json', cookie: authCookie() },
      body: JSON.stringify({ estado: 'cerrado' }),
    });
    assert.equal(response.status, 400);
  });
});

test('PATCH /api/admin/denuncias/:id/estado con JSON invalido devuelve 400', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/admin/denuncias/00000000-0000-0000-0000-000000000000/estado`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json', cookie: authCookie() },
      body: '{estado:cerrado}',
    });
    assert.equal(response.status, 400);
  });
});
