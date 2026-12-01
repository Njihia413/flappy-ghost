import test from 'node:test';
import assert from 'node:assert/strict';
import { flap } from '../src/game-logic.mjs';

test('FR-007: flap gives a stationary ghost upward velocity without mutating state', () => {
  const state = {
    phase: 'active',
    score: 0,
    ghost: { x: 50, y: 100, verticalVelocity: 0, width: 30, height: 30 },
    pipes: { x: 300, width: 50, gapTop: 80, gapBottom: 200, scored: false },
    config: { flapVelocity: -300 },
  };
  const originalState = structuredClone(state);

  const result = flap(state);

  assert.ok(result.ghost.verticalVelocity < 0);
  assert.deepStrictEqual(state, originalState);
});