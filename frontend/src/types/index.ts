export interface CacheItem {
    key: string;
    value: any;
    ttl?: number;
    createdAt?: number;
    lastAccessedAt?: number;
    accessCount?: number;
}

export interface CacheStats {
    totalItems: number;
    hitCount: number;
    missCount: number;
    hitRate: number;
    memoryUsage: number;
    evictionCount: number;
    averageAccessTime: number;
}

export interface CacheOperation {
    operation: 'GET' | 'SET' | 'DELETE' | 'CLEAR';
    key?: string;
    value?: any;
    ttl?: number;
    timestamp: number;
    duration: number;
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: number;
}

export interface CacheKeyValue {
    key: string;
    value: string;
    ttl?: number;
}
