import mongoose from 'mongoose';

const entitySchema = new mongoose.Schema({
  type: { type: String, required: true, index: true, trim: true },
  name: { type: String, required: true, trim: true },
  status: { type: String, default: 'Active', trim: true },
  data: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true, versionKey: false });

export const Entity = mongoose.model('Entity', entitySchema);
