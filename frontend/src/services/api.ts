import axios, { AxiosResponse } from 'axios';
import { CacheItem, CacheStats, CacheOperation, ApiResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/cache';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => config,
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export class CacheApiService {
    static async getItem(key: string): Promise<CacheItem | null> {
        try {
            const response = await api.get(`/${key}`);
            return response.data.data;
        } catch (error: any) {
            if (error.response?.status === 404) {
                return null;
            }
            throw new Error(error.response?.data?.error || 'Failed to get cache item');
        }
    }

    static async setItem(key: string, value: any, ttl?: number): Promise<CacheItem> {
        try {
            const response = await api.post('/', { key, value, ttl });
            return response.data.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to set cache item');
        }
    }

    static async updateItem(key: string, value: any, ttl?: number): Promise<CacheItem> {
        try {
            const response = await api.put(`/${key}`, { value, ttl });
            return response.data.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to update cache item');
        }
    }

    static async deleteItem(key: string): Promise<boolean> {
        try {
            const response = await api.delete(`/${key}`);
            return response.data.data.deleted;
        } catch (error: any) {
            if (error.response?.status === 404) {
                return false;
            }
            throw new Error(error.response?.data?.error || 'Failed to delete cache item');
        }
    }

    static async getAllKeys(): Promise<string[]> {
        try {
            const response = await api.get('/');
            return response.data.data.keys;
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to get cache keys');
        }
    }

    static async clearAll(): Promise<void> {
        try {
            await api.delete('/');
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to clear cache');
        }
    }

    static async getStats(): Promise<CacheStats> {
        try {
            const response = await api.get('/stats');
            return response.data.data;
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to get cache statistics');
        }
    }

    static async getRecentOperations(limit: number = 50): Promise<CacheOperation[]> {
        try {
            const response = await api.get(`/operations?limit=${limit}`);
            return response.data.data.operations;
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Failed to get recent operations');
        }
    }

    static async getAllItems(): Promise<CacheItem[]> {
        try {
            const keys = await this.getAllKeys();
            const items: CacheItem[] = [];

            const itemPromises = keys.map(async (key) => {
                try {
                    const item = await this.getItem(key);
                    return item;
                } catch (error) {
                    return null;
                }
            });

            const results = await Promise.all(itemPromises);

            for (const item of results) {
                if (item) {
                    items.push(item);
                }
            }

            return items;
        } catch (error: any) {
            console.error('Failed to get all cache items:', error);
            throw new Error(error.response?.data?.error || 'Failed to get all cache items');
        }
    }
}

export default CacheApiService;