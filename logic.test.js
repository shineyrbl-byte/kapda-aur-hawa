import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const run = (g, n) => { for (let i = 0; i < n; i++) L.step(g, 1 / 60); return g; };
test('washing hangs, stays whole, and flies with the wind', () => { for (const k in L.CLOTHS) { const g = run(L.hang(k), 400); assert.equal(g.torn, 0, k + g.torn); assert.equal(L.hanging(g), 1); const mid = g.p.reduce((s, q) => s + q.x, 0) / g.p.length; assert.ok(Math.abs(mid - 50) < 2); g.wind = 1.6; run(g, 200); const m2 = g.p.reduce((s, q) => s + q.x, 0) / g.p.length; assert.ok(m2 > mid + 3, k + m2); assert.ok(g.p.every((q) => Number.isFinite(q.x + q.y))); assert.ok(g.torn < 6, k + ' torn ' + g.torn); } });
test('no pins, no cloth; cutting works', () => { const g = L.hang('towel'); assert.ok(L.cut(g, 20, 30, 80, 31) >= 14); assert.ok(L.hanging(g) < 0.7); for (const q of g.p) q.pin = false; run(g, 300); assert.equal(L.hanging(g), 0); assert.ok(g.p.every((q) => q.y > 40)); });
