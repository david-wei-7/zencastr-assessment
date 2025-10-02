import { CacheService } from './CacheService';

describe('CacheService', () => {
    let cacheService: CacheService;

    beforeEach(() => {
        cacheService = new CacheService({
            maxSize: 10,
            defaultTTL: 1000, // 1 second for testing
            evictionPolicy: 'LRU',
            enableStats: true
        });
    });

    afterEach(() => {
        cacheService.clear();
    });

    describe('Basic Operations', () => {
        test('should set and get a value', async () => {
            await cacheService.set('key1', 'value1');
            const result = await cacheService.get('key1');
            expect(result).toBe('value1');
        });

        test('should return null for non-existent key', async () => {
            const result = await cacheService.get('non-existent');
            expect(result).toBeNull();
        });

        test('should delete a key', async () => {
            await cacheService.set('key1', 'value1');
            const deleted = await cacheService.delete('key1');
            expect(deleted).toBe(true);

            const result = await cacheService.get('key1');
            expect(result).toBeNull();
        });

        test('should return false when deleting non-existent key', async () => {
            const deleted = await cacheService.delete('non-existent');
            expect(deleted).toBe(false);
        });

        test('should clear all items', async () => {
            await cacheService.set('key1', 'value1');
            await cacheService.set('key2', 'value2');

            await cacheService.clear();

            const keys = await cacheService.keys();
            expect(keys).toHaveLength(0);
        });
    });

    describe('TTL Functionality', () => {
        test('should expire items after TTL', async () => {
            await cacheService.set('key1', 'value1', 100); // 100ms TTL

            // Should exist immediately
            let result = await cacheService.get('key1');
            expect(result).toBe('value1');

            // Wait for expiration
            await new Promise(resolve => setTimeout(resolve, 150));

            // Should be expired
            result = await cacheService.get('key1');
            expect(result).toBeNull();
        });
    });

    describe('Statistics', () => {
        test('should track hit and miss counts', async () => {
            const stats = cacheService.getStats();
            expect(stats.hitCount).toBe(0);
            expect(stats.missCount).toBe(0);

            // Miss
            await cacheService.get('non-existent');

            // Hit
            await cacheService.set('key1', 'value1');
            await cacheService.get('key1');

            const updatedStats = cacheService.getStats();
            expect(updatedStats.hitCount).toBe(1);
            expect(updatedStats.missCount).toBe(1);
            expect(updatedStats.hitRate).toBe(0.5);
        });
    });

    describe('Eviction', () => {
        test('should evict items when max size is reached', async () => {
            // Fill cache to capacity
            for (let i = 0; i < 10; i++) {
                await cacheService.set(`key${i}`, `value${i}`);
            }

            // Add one more item to trigger eviction
            await cacheService.set('key10', 'value10');

            const keys = await cacheService.keys();
            expect(keys.length).toBeLessThanOrEqual(10);
        });
    });
});
