import React, { useState } from 'react';
import { Activity, Clock, Database, Trash2, Plus, Search, Filter } from 'lucide-react';
import { CacheOperation } from '../types';

interface OperationsLogProps {
    operations: CacheOperation[];
}

const OperationsLog: React.FC<OperationsLogProps> = ({ operations }) => {
    const [filter, setFilter] = useState<'ALL' | 'GET' | 'SET' | 'DELETE' | 'CLEAR'>('ALL');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredOperations = operations.filter(op => {
        const matchesFilter = filter === 'ALL' || op.operation === filter;
        const matchesSearch = !searchTerm ||
            op.key?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            op.operation.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getOperationIcon = (operation: string) => {
        switch (operation) {
            case 'GET':
                return <Database className="h-4 w-4" />;
            case 'SET':
                return <Plus className="h-4 w-4" />;
            case 'DELETE':
                return <Trash2 className="h-4 w-4" />;
            case 'CLEAR':
                return <Trash2 className="h-4 w-4" />;
            default:
                return <Activity className="h-4 w-4" />;
        }
    };

    const getOperationColor = (operation: string) => {
        switch (operation) {
            case 'GET':
                return 'text-blue-600 bg-blue-50';
            case 'SET':
                return 'text-green-600 bg-green-50';
            case 'DELETE':
                return 'text-red-600 bg-red-50';
            case 'CLEAR':
                return 'text-orange-600 bg-orange-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    const formatTimestamp = (timestamp: number) => {
        return new Date(timestamp).toLocaleString();
    };

    const formatDuration = (duration: number) => {
        if (duration < 1) return '< 1ms';
        if (duration < 1000) return `${duration.toFixed(2)}ms`;
        return `${(duration / 1000).toFixed(2)}s`;
    };

    const formatValue = (value: any) => {
        if (value === undefined || value === null) return 'N/A';
        if (typeof value === 'string') return value.length > 50 ? value.substring(0, 50) + '...' : value;
        return JSON.stringify(value).length > 50 ?
            JSON.stringify(value).substring(0, 50) + '...' :
            JSON.stringify(value);
    };

    const operationCounts = operations.reduce((acc, op) => {
        acc[op.operation] = (acc[op.operation] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    if (operations.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                <Activity className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No operations yet</h3>
                <p className="text-gray-500">Operations will appear here as you interact with the cache.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search operations..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4 text-gray-400" />
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value as any)}
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="ALL">All Operations</option>
                                <option value="GET">GET ({operationCounts.GET || 0})</option>
                                <option value="SET">SET ({operationCounts.SET || 0})</option>
                                <option value="DELETE">DELETE ({operationCounts.DELETE || 0})</option>
                                <option value="CLEAR">CLEAR ({operationCounts.CLEAR || 0})</option>
                            </select>
                        </div>
                    </div>

                    <div className="text-sm text-gray-500">
                        Showing {filteredOperations.length} of {operations.length} operations
                    </div>
                </div>
            </div>

            {/* Operations List */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Recent Operations</h2>
                    <p className="text-sm text-gray-500 mt-1">Real-time log of cache operations</p>
                </div>

                <div className="divide-y divide-gray-200">
                    {filteredOperations.map((operation, index) => (
                        <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex items-start space-x-4">
                                <div className={`p-2 rounded-lg ${getOperationColor(operation.operation)}`}>
                                    {getOperationIcon(operation.operation)}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-sm font-medium text-gray-900">
                                            {operation.operation}
                                        </h3>
                                        {operation.key && (
                                            <span className="text-sm text-gray-500">
                                                Key: <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">{operation.key}</code>
                                            </span>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-500">Timestamp:</span>
                                            <div className="flex items-center space-x-1 mt-1">
                                                <Clock className="h-3 w-3 text-gray-400" />
                                                <span className="text-gray-900">{formatTimestamp(operation.timestamp)}</span>
                                            </div>
                                        </div>

                                        <div>
                                            <span className="text-gray-500">Duration:</span>
                                            <div className="text-gray-900 mt-1">{formatDuration(operation.duration)}</div>
                                        </div>

                                        <div>
                                            <span className="text-gray-500">Value:</span>
                                            <div className="text-gray-900 mt-1 font-mono text-xs">
                                                {formatValue(operation.value)}
                                            </div>
                                        </div>
                                    </div>

                                    {operation.ttl && (
                                        <div className="mt-2 text-sm">
                                            <span className="text-gray-500">TTL:</span>
                                            <span className="text-gray-900 ml-1">{operation.ttl}ms</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredOperations.length === 0 && (
                    <div className="p-12 text-center">
                        <Activity className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-500">No operations match your current filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OperationsLog;
