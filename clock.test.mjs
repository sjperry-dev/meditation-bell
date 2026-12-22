import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tick } from './app/components/clock.ts';

test('rounds up until the exact deadline', () => {
  assert.deepEqual(tick(299999, 300000, 300000), {due:false, next:300000, seconds:1});
  assert.deepEqual(tick(300000, 300000, 300000), {due:true, next:600000, seconds:300});
});

test('resuming after three intervals rings once and keeps the original schedule', () => {
  const result = tick(904200, 300000, 300000);
  assert.deepEqual(result, {due:true, next:1200000, seconds:296});
  assert.equal(tick(904201, result.next, 300000).due, false);
});
