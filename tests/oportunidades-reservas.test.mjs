import { test } from 'node:test';
import assert from 'node:assert/strict';
import metrics from '../tools/oportunidades/metrics.js';
const { valid, normalize } = metrics;

test('existing opportunities remain valid and can be marked as a scheduled assessment', () => {
  const now = '2026-12-25T12:00:00.000Z';
  const previous = normalize({ id: 'test-id', client: 'Empresa de prueba', contact: '', service: 'Soporte IT', source: 'Otro', stage: 'Consulta', value: '', next: '', due: '', reference: '', notes: '', created: now, updated: now });
  assert.equal(valid(previous), true);
  assert.equal(valid({ ...previous, stage: 'Evaluación agendada' }), true);
  assert.equal(valid({ ...previous, stage: 'Desconocido' }), false);
});
