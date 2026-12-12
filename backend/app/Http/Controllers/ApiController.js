import { entityService } from '../../Services/EntityService.js';
import { collectionResource, entityResource } from '../Resources/entityResource.js';

const send = (res, data, status = 200) => res.status(status).json({ success: true, data });

export const health = (req, res) => send(res, { status: 'ok', service: 'pdms-api', timestamp: new Date().toISOString() });
export const dashboard = async (req, res) => send(res, await entityService.summary());
export const searchEntities = async (req, res) => send(res, collectionResource(await entityService.searchAll(req.query.q)));
export const listEntities = async (req, res) => send(res, collectionResource(await entityService.list(req.params.type, req.query.search)));
export const getEntity = async (req, res) => send(res, entityResource(await entityService.get(req.params.type, req.params.id)));
export const createEntity = async (req, res) => send(res, entityResource(await entityService.create(req.params.type, req.body)), 201);
export const updateEntity = async (req, res) => send(res, entityResource(await entityService.update(req.params.type, req.params.id, req.body)));
export const deleteEntity = async (req, res) => send(res, entityResource(await entityService.remove(req.params.type, req.params.id)));
