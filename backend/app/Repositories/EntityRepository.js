import { Entity } from '../Models/Entity.js';

export const entityRepository = {
  list: (type, search = '') => {
    const filter = { type };
    if (search) { const escaped = String(search).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); filter.$or = [{ name: { $regex: escaped, $options: 'i' } }, { status: { $regex: escaped, $options: 'i' } }]; }
    return Entity.find(filter).sort({ createdAt: -1 }).lean();
  },
  searchAll: async (search) => {
    const escaped = String(search).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return Entity.find({ $or: [{ name: { $regex: escaped, $options: 'i' } }, { status: { $regex: escaped, $options: 'i' } }] }).sort({ createdAt: -1 }).limit(50).lean();
  },
  findById: (id, type) => Entity.findOne({ _id: id, type }).lean(),
  create: (payload) => Entity.create(payload),
  update: (id, type, payload) => Entity.findOneAndUpdate({ _id: id, type }, payload, { new: true, runValidators: true }).lean(),
  remove: (id, type) => Entity.findOneAndDelete({ _id: id, type }).lean(),
  count: (type) => Entity.countDocuments({ type }),
};
