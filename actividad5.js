/**
 * Actividad 5 — Flujo CRUD Completo
 * Login (setup) → Crear → Leer → Actualizar → Eliminar cocodrilo privado
 */
import http from 'k6/http';
import { check, sleep, fail } from 'k6';

export const options = {
  vus: 2,
  duration: '1m',
};

export function setup() {
  const username = __ENV.USERNAME || 'test@loadimpact.com';
  const password = __ENV.PASSWORD || '1234';

  const url = 'https://test-api.k6.io/auth/token/login/';
  const payload = JSON.stringify({ username, password });
  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const res = http.post(url, payload, params);
  const loginOk = check(res, {
    'login status 200': (r) => r.status === 200,
  });

  if (!loginOk) {
    fail('Login fallido');
  }

  const data = res.json();
  const token = data.access;
  if (!token) {
    fail('Login fallido');
  }
  return { token };
}

export default function (data) {
  const baseUrl = 'https://test-api.k6.io/my/crocodiles';
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${data.token}`,
  };

  // 2. Crear cocodrilo
  const name = `Coco-${Date.now()}-${__VU}`;
  const createPayload = JSON.stringify({ name, sex: 'M' });
  const createRes = http.post(`${baseUrl}/`, createPayload, { headers });

  check(createRes, {
    'create status 201': (r) => r.status === 201,
  });

  if (createRes.status !== 201) {
    sleep(1);
    return;
  }

  const created = createRes.json();
  const id = created.id;
  if (!id) {
    fail('No se obtuvo id del cocodrilo creado');
    return;
  }

  // 3. Leer cocodrilo
  const getRes = http.get(`${baseUrl}/${id}/`, { headers });
  check(getRes, {
    'read status 200': (r) => r.status === 200,
    'read name matches': (r) => r.json('name') === name,
  });

  // 4. Actualizar cocodrilo
  const newName = `${name}-updated`;
  const updatePayload = JSON.stringify({ name: newName, sex: 'M' });
  const updateRes = http.put(`${baseUrl}/${id}/`, updatePayload, { headers });
  check(updateRes, {
    'update status 200': (r) => r.status === 200,
    'update name changed': (r) => r.json('name') === newName,
  });

  // 5. Eliminar cocodrilo
  const deleteRes = http.del(`${baseUrl}/${id}/`, null, { headers });
  check(deleteRes, {
    'delete status 204': (r) => r.status === 204,
  });

  sleep(1);
}
