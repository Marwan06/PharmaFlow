import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app/app.js';

test('creates an express application', () => {
  const app = createApp();
  assert.equal(typeof app.listen, 'function');
});
