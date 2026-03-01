/**
 * Actividad 2 — Prueba con Autenticación JWT
 * Login en setup(), peticiones autenticadas a /my/crocodiles/
 */
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 3,
  duration: '30s',
  thresholds: {
    'http_req_failed': ['rate<0.01'],
  },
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
  const data = res.json();
  return { token: data.access };
}

export default function (data) {
  const url = 'https://test-api.k6.io/my/crocodiles/';
  const params = {
    headers: {
      'Authorization': `Bearer ${data.token}`,
    },
  };

  const res = http.get(url, params);

  check(res, {
    'status was 200': (r) => r.status === 200,
    'content-type is json': (r) => (r.headers['Content-Type'] || '').includes('application/json'),
  });

  sleep(1);
}
