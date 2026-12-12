export function entityResource(entity) {
  if (!entity) return null;
  return {
    id: entity._id?.toString?.() || entity.id,
    type: entity.type,
    name: entity.name,
    status: entity.status,
    data: entity.data || {},
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}

export function collectionResource(items) {
  return items.map(entityResource);
}
