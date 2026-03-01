/**
 * Actividad 1 — Script Básico de Prueba GET
 * Pruebas de rendimiento con k6 - API: https://test-api.k6.io
 */
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '20s',
  thresholds: {
    'http_req_duration': ['p(95)<600'],
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io/public/crocodiles/');

  check(res, {
    'status was 200': (r) => r.status === 200,
    'body not empty': (r) => r.body.length > 0,
  });

  sleep(1);
}
