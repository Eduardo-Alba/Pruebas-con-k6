/**
 * Actividad 4 — Métricas Personalizadas y Exportación a JSON
 * Rate, Trend, Counter y export con --out json=resultados.json
 */
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

const tasa_errores = new Rate('tasa_errores');
const tiempo_lista = new Trend('tiempo_lista');
const total_cocodrilos = new Counter('total_cocodrilos');

export const options = {
  vus: 5,
  duration: '20s',
  thresholds: {
    'tasa_errores': ['rate<0.02'],
  },
};

export default function () {
  const url = 'https://test-api.k6.io/public/crocodiles/';
  const res = http.get(url);

  tiempo_lista.add(res.timings.duration);
  tasa_errores.add(res.status !== 200);

  if (res.status === 200) {
    try {
      const crocodiles = res.json();
      const count = Array.isArray(crocodiles) ? crocodiles.length : 0;
      total_cocodrilos.add(count);
    } catch (_) {
      tasa_errores.add(true);
    }
  }

  check(res, {
    'status was 200': (r) => r.status === 200,
  });

  sleep(1);
}
