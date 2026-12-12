import test from 'node:test';
import assert from 'node:assert/strict';
import { env } from '../config/env.js';
import { authService } from '../app/Services/AuthService.js';
import { validateEntityPayload } from '../app/Http/Requests/entityRequest.js';

test('public registration is disabled unless explicitly enabled in environment', async () => {
  if (env.allowPublicRegistration) return;
  await assert.rejects(() => authService.register({ name: 'Test User', email: 'test@example.com', password: 'LongEnoughPassword123' }), (error) => error.statusCode === 403);
});
test('entity validation rejects non-object and oversized data payloads', () => {
  assert.throws(() => validateEntityPayload(null), (error) => error.statusCode === 422);
  assert.throws(() => validateEntityPayload({ name: 'Valid', data: { value: 'x'.repeat(13000) } }), (error) => error.statusCode === 422);
});
