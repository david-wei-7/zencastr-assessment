import { Router, Request, Response } from 'express';
import { CacheService } from '../services/CacheService';
import { ApiResponse } from '../types';

const router = Router();
const cacheService = new CacheService({
    maxSize: 1000,
    defaultTTL: 300000,
    evictionPolicy: 'LRU',
    enableStats: true
});

const createResponse = <T>(success: boolean, data?: T, error?: string): ApiResponse<T> => ({
    success,
    data,
    error,
    timestamp: Date.now()
});

router.get('/stats', async (req: Request, res: Response) => {
    try {
        const stats = cacheService.getStats();
        return res.json(createResponse(true, stats));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.get('/operations', async (req: Request, res: Response) => {
    try {
        const limit = parseInt(req.query.limit as string) || 50;
        const operations = cacheService.getRecentOperations(limit);
        return res.json(createResponse(true, { operations }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const keys = await cacheService.keys();
        return res.json(createResponse(true, { keys }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.get('/:key', async (req: Request, res: Response) => {
    try {
        const { key } = req.params;
        const value = await cacheService.get(key);

        if (value === null) {
            return res.status(404).json(createResponse(false, null, 'Key not found'));
        }

        const item = cacheService.getFullItem(key);
        if (!item) {
            return res.status(404).json(createResponse(false, null, 'Key not found'));
        }

        return res.json(createResponse(true, {
            key: item.key,
            value: item.value,
            ttl: item.ttl,
            createdAt: item.createdAt,
            lastAccessedAt: item.lastAccessedAt,
            accessCount: item.accessCount
        }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.post('/', async (req: Request, res: Response) => {
    try {
        const { key, value, ttl } = req.body;

        if (!key) {
            return res.status(400).json(createResponse(false, null, 'Key is required'));
        }

        if (value === undefined) {
            return res.status(400).json(createResponse(false, null, 'Value is required'));
        }

        await cacheService.set(key, value, ttl);
        return res.json(createResponse(true, { key, value, ttl }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.put('/:key', async (req: Request, res: Response) => {
    try {
        const { key } = req.params;
        const { value, ttl } = req.body;

        if (value === undefined) {
            return res.status(400).json(createResponse(false, null, 'Value is required'));
        }

        await cacheService.set(key, value, ttl);
        return res.json(createResponse(true, { key, value, ttl }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.delete('/:key', async (req: Request, res: Response) => {
    try {
        const { key } = req.params;
        const deleted = await cacheService.delete(key);

        if (!deleted) {
            return res.status(404).json(createResponse(false, null, 'Key not found'));
        }

        return res.json(createResponse(true, { key, deleted: true }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

router.delete('/', async (req: Request, res: Response) => {
    try {
        await cacheService.clear();
        return res.json(createResponse(true, { message: 'Cache cleared successfully' }));
    } catch (error) {
        return res.status(500).json(createResponse(false, null, 'Internal server error'));
    }
});

export default router;