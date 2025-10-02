import { CacheItem, CacheStats, CacheConfig, CacheOperation } from '../types';

export class CacheService {
    private cache: Map<string, CacheItem> = new Map();
    private config: CacheConfig;
    private stats: CacheStats;
    private operations: CacheOperation[] = [];
    private maxOperationsHistory = 1000;

    constructor(config: Partial<CacheConfig> = {}) {
        this.config = {
            maxSize: 1000,
            defaultTTL: 300000,
            evictionPolicy: 'LRU',
            enableStats: true,
            ...config
        };

        this.stats = {
            totalItems: 0,
            hitCount: 0,
            missCount: 0,
            hitRate: 0,
            memoryUsage: 0,
            evictionCount: 0,
            averageAccessTime: 0
        };

        setInterval(() => this.cleanupExpiredItems(), 60000);
    }

    getFullItem<T>(key: string): CacheItem<T> | null {
        const item = this.cache.get(key);

        if (!item) {
            return null;
        }

        if (this.isExpired(item)) {
            this.cache.delete(key);
            return null;
        }

        return item as CacheItem<T>;
    }

    async get<T>(key: string): Promise<T | null> {
        const startTime = performance.now();

        try {
            const item = this.cache.get(key);

            if (!item) {
                this.stats.missCount++;
                this.updateHitRate();
                return null;
            }

            if (this.isExpired(item)) {
                this.cache.delete(key);
                this.stats.missCount++;
                this.updateHitRate();
                return null;
            }

            item.lastAccessedAt = Date.now();
            item.accessCount++;
            this.stats.hitCount++;
            this.updateHitRate();

            const duration = performance.now() - startTime;
            this.recordOperation('GET', key, undefined, undefined, duration);

            return item.value as T;
        } catch (error) {
            const duration = performance.now() - startTime;
            this.recordOperation('GET', key, undefined, undefined, duration);
            throw error;
        }
    }

    async set<T>(key: string, value: T, ttl?: number): Promise<boolean> {
        const startTime = performance.now();

        try {
            if (this.cache.size >= this.config.maxSize && !this.cache.has(key)) {
                this.evictItems();
            }

            const item: CacheItem<T> = {
                key,
                value,
                ttl: ttl || this.config.defaultTTL,
                createdAt: Date.now(),
                lastAccessedAt: Date.now(),
                accessCount: 0
            };

            this.cache.set(key, item);
            this.updateMemoryUsage();

            const duration = performance.now() - startTime;
            this.recordOperation('SET', key, value, ttl, duration);

            return true;
        } catch (error) {
            const duration = performance.now() - startTime;
            this.recordOperation('SET', key, value, ttl, duration);
            throw error;
        }
    }

    async delete(key: string): Promise<boolean> {
        const startTime = performance.now();

        try {
            const existed = this.cache.delete(key);
            this.updateMemoryUsage();

            const duration = performance.now() - startTime;
            this.recordOperation('DELETE', key, undefined, undefined, duration);

            return existed;
        } catch (error) {
            const duration = performance.now() - startTime;
            this.recordOperation('DELETE', key, undefined, undefined, duration);
            throw error;
        }
    }

    async clear(): Promise<void> {
        const startTime = performance.now();

        try {
            this.cache.clear();
            this.stats.totalItems = 0;
            this.stats.memoryUsage = 0;

            const duration = performance.now() - startTime;
            this.recordOperation('CLEAR', undefined, undefined, undefined, duration);
        } catch (error) {
            const duration = performance.now() - startTime;
            this.recordOperation('CLEAR', undefined, undefined, undefined, duration);
            throw error;
        }
    }

    async keys(): Promise<string[]> {
        return Array.from(this.cache.keys());
    }

    getStats(): CacheStats {
        this.stats.totalItems = this.cache.size;
        this.updateMemoryUsage();
        return { ...this.stats };
    }

    getRecentOperations(limit: number = 50): CacheOperation[] {
        return this.operations.slice(-limit).reverse();
    }

    private isExpired(item: CacheItem): boolean {
        if (!item.ttl) return false;
        return Date.now() - item.createdAt > item.ttl;
    }

    private cleanupExpiredItems(): void {
        const now = Date.now();
        for (const [key, item] of this.cache.entries()) {
            if (this.isExpired(item)) {
                this.cache.delete(key);
            }
        }
        this.updateMemoryUsage();
    }

    private evictItems(): void {
        const itemsToEvict = Math.ceil(this.config.maxSize * 0.1);

        switch (this.config.evictionPolicy) {
            case 'LRU':
                this.evictLRU(itemsToEvict);
                break;
            case 'LFU':
                this.evictLFU(itemsToEvict);
                break;
            case 'FIFO':
                this.evictFIFO(itemsToEvict);
                break;
        }

        this.stats.evictionCount += itemsToEvict;
    }

    private evictLRU(count: number): void {
        const sortedItems = Array.from(this.cache.entries())
            .sort(([, a], [, b]) => a.lastAccessedAt - b.lastAccessedAt);

        for (let i = 0; i < count && i < sortedItems.length; i++) {
            this.cache.delete(sortedItems[i][0]);
        }
    }

    private evictLFU(count: number): void {
        const sortedItems = Array.from(this.cache.entries())
            .sort(([, a], [, b]) => a.accessCount - b.accessCount);

        for (let i = 0; i < count && i < sortedItems.length; i++) {
            this.cache.delete(sortedItems[i][0]);
        }
    }

    private evictFIFO(count: number): void {
        const sortedItems = Array.from(this.cache.entries())
            .sort(([, a], [, b]) => a.createdAt - b.createdAt);

        for (let i = 0; i < count && i < sortedItems.length; i++) {
            this.cache.delete(sortedItems[i][0]);
        }
    }

    private updateHitRate(): void {
        const total = this.stats.hitCount + this.stats.missCount;
        this.stats.hitRate = total > 0 ? this.stats.hitCount / total : 0;
    }

    private updateMemoryUsage(): void {
        let totalSize = 0;
        for (const [, item] of this.cache.entries()) {
            totalSize += this.estimateItemSize(item);
        }
        this.stats.memoryUsage = totalSize;
    }

    private estimateItemSize(item: CacheItem): number {
        const keySize = Buffer.byteLength(item.key, 'utf8');
        const valueSize = Buffer.byteLength(JSON.stringify(item.value), 'utf8');
        const metadataSize = 200;
        return keySize + valueSize + metadataSize;
    }

    private recordOperation(
        operation: CacheOperation['operation'],
        key?: string,
        value?: any,
        ttl?: number,
        duration?: number
    ): void {
        if (!this.config.enableStats) return;

        const op: CacheOperation = {
            operation,
            key,
            value,
            ttl,
            timestamp: Date.now(),
            duration: duration || 0
        };

        this.operations.push(op);

        if (this.operations.length > this.maxOperationsHistory) {
            this.operations = this.operations.slice(-this.maxOperationsHistory);
        }

        const recentOps = this.operations.slice(-100);
        const avgTime = recentOps.reduce((sum, op) => sum + op.duration, 0) / recentOps.length;
        this.stats.averageAccessTime = avgTime;
    }
}