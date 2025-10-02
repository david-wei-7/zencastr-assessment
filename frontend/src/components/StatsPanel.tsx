import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Database, TrendingUp, Clock, HardDrive, Activity, Target } from 'lucide-react';
import { CacheStats } from '../types';

interface StatsPanelProps {
    stats: CacheStats;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat().format(num);
    };

    const formatPercentage = (num: number) => {
        return (num * 100).toFixed(2) + '%';
    };

    const formatTime = (ms: number) => {
        if (ms < 1) return '< 1ms';
        if (ms < 1000) return ms.toFixed(2) + 'ms';
        return (ms / 1000).toFixed(2) + 's';
    };

    // Data for charts
    const hitMissData = [
        { name: 'Hits', value: stats.hitCount, color: '#10B981' },
        { name: 'Misses', value: stats.missCount, color: '#EF4444' }
    ];

    const performanceData = [
        { name: 'Hit Rate', value: stats.hitRate * 100, color: '#3B82F6' },
        { name: 'Miss Rate', value: (1 - stats.hitRate) * 100, color: '#EF4444' }
    ];

    const statCards = [
        {
            title: 'Total Items',
            value: formatNumber(stats.totalItems),
            icon: Database,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
        },
        {
            title: 'Hit Rate',
            value: formatPercentage(stats.hitRate),
            icon: TrendingUp,
            color: 'text-green-600',
            bgColor: 'bg-green-50'
        },
        {
            title: 'Memory Usage',
            value: formatBytes(stats.memoryUsage),
            icon: HardDrive,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50'
        },
        {
            title: 'Avg Access Time',
            value: formatTime(stats.averageAccessTime),
            icon: Clock,
            color: 'text-orange-600',
            bgColor: 'bg-orange-50'
        },
        {
            title: 'Evictions',
            value: formatNumber(stats.evictionCount),
            icon: Activity,
            color: 'text-red-600',
            bgColor: 'bg-red-50'
        },
        {
            title: 'Total Requests',
            value: formatNumber(stats.hitCount + stats.missCount),
            icon: Target,
            color: 'text-indigo-600',
            bgColor: 'bg-indigo-50'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
                            <div className="flex items-center">
                                <div className={`p-3 rounded-lg ${card.bgColor}`}>
                                    <Icon className={`h-6 w-6 ${card.color}`} />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">{card.title}</p>
                                    <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Hit/Miss Chart */}
                <div className="bg-white rounded-lg shadow-sm border p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cache Performance</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={hitMissData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {hitMissData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => formatNumber(Number(value))} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex justify-center space-x-6">
                        {hitMissData.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                <span className="text-sm text-gray-600">{item.name}: {formatNumber(item.value)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance Rate Chart */}
                <div className="bg-white rounded-lg shadow-sm border p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Hit/Miss Rate</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip formatter={(value) => formatNumber(Number(value)) + '%'} />
                                <Bar dataKey="value" fill="#3B82F6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Detailed Stats */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-3">Cache Operations</h4>
                        <dl className="space-y-2">
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Total Hits:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatNumber(stats.hitCount)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Total Misses:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatNumber(stats.missCount)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Total Requests:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatNumber(stats.hitCount + stats.missCount)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Evictions:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatNumber(stats.evictionCount)}</dd>
                            </div>
                        </dl>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-3">Performance Metrics</h4>
                        <dl className="space-y-2">
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Hit Rate:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatPercentage(stats.hitRate)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Miss Rate:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatPercentage(1 - stats.hitRate)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Avg Access Time:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatTime(stats.averageAccessTime)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-sm text-gray-600">Memory Usage:</dt>
                                <dd className="text-sm font-medium text-gray-900">{formatBytes(stats.memoryUsage)}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsPanel;
