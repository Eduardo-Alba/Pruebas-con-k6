/**
 * Actividad 3 — Escenarios de Carga Avanzados
 * Tres escenarios: carga estable, rampa de subida y pico de tráfico
 */
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    carga_estable: {
      executor: 'constant-vus',
      vus: 20,
      duration: '1m',
    },
    rampa_subida: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 50 },
        { duration: '1m', target: 50 },
        { duration: '30s', target: 0 },
      ],
      startTime: '30s',
    },
    pico: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 100 },
        { duration: '10s', target: 100 },
        { duration: '10s', target: 0 },
      ],
      startTime: '2m',
    },
  },
  thresholds: {
    'http_req_duration': ['p(90)<800'],
    'http_req_failed': ['rate<0.05'],
  },
};

export default function () {
  const baseUrl = 'https://test-api.k6.io/public/crocodiles';

  const resList = http.get(`${baseUrl}/`);
  check(resList, {
    'list status 200': (r) => r.status === 200,
  });

  const resSingle = http.get(`${baseUrl}/3/`);
  check(resSingle, {
    'single status 200': (r) => r.status === 200,
    'crocodile name not empty': (r) => {
      try {
        const body = r.json();
        return body && body.name && body.name.length > 0;
      } catch (_) {
        return false;
      }
    },
  });

  sleep(Math.random() * 2 + 1);
}
