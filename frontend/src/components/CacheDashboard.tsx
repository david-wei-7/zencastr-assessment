import React, { useState, useEffect } from 'react';
import { Database, Trash2 } from 'lucide-react';
import CacheItemList from './CacheItemList';
import AddItemForm from './AddItemForm';
import StatsPanel from './StatsPanel';
import OperationsLog from './OperationsLog';
import { CacheItem, CacheStats, CacheOperation } from '../types';
import CacheApiService from '../services/api';

const CacheDashboard: React.FC = () => {
    const [items, setItems] = useState<CacheItem[]>([]);
    const [stats, setStats] = useState<CacheStats | null>(null);
    const [operations, setOperations] = useState<CacheOperation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'items' | 'stats' | 'operations'>('items');

    useEffect(() => {
        loadData();
        const interval = setInterval(loadData, 5000);
        return () => clearInterval(interval);
    }, []);

    const loadData = async () => {
        try {
            setError(null);
            const [itemsData, statsData, operationsData] = await Promise.all([
                CacheApiService.getAllItems(),
                CacheApiService.getStats(),
                CacheApiService.getRecentOperations(20)
            ]);

            setItems(itemsData);
            setStats(statsData);
            setOperations(operationsData);
        } catch (err: any) {
            console.error('Error loading cache data:', err);
            if (err.message.includes('Network Error') || err.message.includes('ECONNREFUSED')) {
                setError('Unable to connect to cache service. Please ensure the backend is running on port 3001.');
            } else if (err.message.includes('timeout')) {
                setError('Request timed out. The cache service may be slow to respond.');
            } else {
                setError(`Failed to load cache data: ${err.message}`);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleAddItem = async (key: string, value: string, ttl?: number) => {
        try {
            await CacheApiService.setItem(key, value, ttl);
            await loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDeleteItem = async (key: string) => {
        try {
            await CacheApiService.deleteItem(key);
            await loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleClearAll = async () => {
        try {
            await CacheApiService.clearAll();
            await loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading cache dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center space-x-3">
                            <Database className="h-8 w-8 text-blue-600" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Cache Dashboard</h1>
                                <p className="text-sm text-gray-500">Redis-like in-memory cache service</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            {stats && (
                                <div className="text-right">
                                    <div className="text-sm text-gray-500">Memory Usage</div>
                                    <div className="text-lg font-semibold text-gray-900">
                                        {formatBytes(stats.memoryUsage)}
                                    </div>
                                </div>
                            )}
                            <button
                                onClick={handleClearAll}
                                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                <Trash2 className="h-4 w-4" />
                                <span>Clear All</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex">
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('items')}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'items'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center space-x-2">
                                <Database className="h-4 w-4" />
                                <span>Cache Items ({items.length})</span>
                            </div>
                        </button>
                        <button
                            onClick={() => setActiveTab('stats')}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'stats'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center space-x-2">
                                <Database className="h-4 w-4" />
                                <span>Statistics</span>
                            </div>
                        </button>
                        <button
                            onClick={() => setActiveTab('operations')}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'operations'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center space-x-2">
                                <Database className="h-4 w-4" />
                                <span>Operations Log</span>
                            </div>
                        </button>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                {activeTab === 'items' && (
                    <div className="space-y-6">
                        <AddItemForm onAddItem={handleAddItem} />
                        <CacheItemList items={items} onDeleteItem={handleDeleteItem} />
                    </div>
                )}

                {activeTab === 'stats' && stats && (
                    <StatsPanel stats={stats} />
                )}

                {activeTab === 'operations' && (
                    <OperationsLog operations={operations} />
                )}
            </div>
        </div>
    );
};

export default CacheDashboard;