export interface CacheItem<T = any> {
    key: string;
    value: T;
    ttl?: number; // Time to live in milliseconds
    createdAt: number;
    lastAccessedAt: number;
    accessCount: number;
}

export interface CacheStats {
    totalItems: number;
    hitCount: number;
    missCount: number;
    hitRate: number;
    memoryUsage: number; // Estimated memory usage in bytes
    evictionCount: number;
    averageAccessTime: number; // Average time to access an item in ms
}

export interface CacheConfig {
    maxSize: number;
    defaultTTL?: number;
    evictionPolicy: 'LRU' | 'LFU' | 'FIFO';
    enableStats: boolean;
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: number;
}

export interface CacheOperation {
    operation: 'GET' | 'SET' | 'DELETE' | 'CLEAR';
    key?: string;
    value?: any;
    ttl?: number;
    timestamp: number;
    duration: number; // Operation duration in ms
}
