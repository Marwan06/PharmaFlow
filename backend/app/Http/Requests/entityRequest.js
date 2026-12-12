import { AppError } from '../../Exceptions/AppError.js';

export function validateEntityPayload(body = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new AppError('A valid record body is required.', 422);
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name) throw new AppError('The name field is required.', 422, { field: 'name' });
  if (name.length > 160) throw new AppError('The name field must be 160 characters or fewer.', 422, { field: 'name' });
  const status = typeof body.status === 'string' ? body.status.trim() : 'Active';
  if (!status || status.length > 40) throw new AppError('Status must be between 1 and 40 characters.', 422);
  const data = body.data && typeof body.data === 'object' && !Array.isArray(body.data) ? body.data : {};
  if (JSON.stringify(data).length > 12000) throw new AppError('Record details are too large.', 422);
  return { name, status, data };
}
