
import test from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL || 'http://localhost:3000';

async function call(path, options = {}) {
  const res = await fetch(BASE + path, options);
  let data;
  try {
    data = await res.json();
  } catch {}
  return { res, data };
}

test('API joignable et liste JSON', async () => {
  const { res, data } = await call('/api/tasks');
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(data));
});

test('Filtre invalide : 400', async () => {
  const { res } = await call('/api/tasks?priority=urgent');
  assert.equal(res.status, 400);
});

test('Route écriture sans JWT : 401', async () => {
  const { res } = await call('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Test' })
  });
  assert.equal(res.status, 401);
});

test('Page HTML disponible', async () => {
  const res = await fetch(BASE + '/');
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Mes tâches/);
});
