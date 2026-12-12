import { isEntityType } from '../Enums/EntityType.js';
import { AppError } from '../Exceptions/AppError.js';
import { entityRepository } from '../Repositories/EntityRepository.js';
import { validateEntityPayload } from '../Http/Requests/entityRequest.js';

function assertType(type) {
  if (!isEntityType(type)) throw new AppError(`Unsupported entity type: ${type}`, 404);
}

export const entityService = {
  async searchAll(search) { if (typeof search !== 'string' || search.trim().length < 2) return []; return entityRepository.searchAll(search.trim()); },
  async list(type, search) { assertType(type); return entityRepository.list(type, search); },
  async get(type, id) { assertType(type); const item = await entityRepository.findById(id, type); if (!item) throw new AppError('Entity not found.', 404); return item; },
  async create(type, body) { assertType(type); return entityRepository.create({ type, ...validateEntityPayload(body) }); },
  async update(type, id, body) { assertType(type); const item = await entityRepository.update(id, type, validateEntityPayload(body)); if (!item) throw new AppError('Entity not found.', 404); return item; },
  async remove(type, id) { assertType(type); const item = await entityRepository.remove(id, type); if (!item) throw new AppError('Entity not found.', 404); return item; },
  async summary() {
    const counts = await Promise.all(['employees', 'pharmacies', 'suppliers', 'inventory', 'sales', 'deliveries'].map(async (type) => [type, await entityRepository.count(type)]));
    return Object.fromEntries(counts);
  },
};
