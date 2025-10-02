import React, { useState } from 'react';
import { Trash2, Copy, Eye, EyeOff, Clock, Database } from 'lucide-react';
import { CacheItem } from '../types';

interface CacheItemListProps {
    items: CacheItem[];
    onDeleteItem: (key: string) => void;
}

const CacheItemList: React.FC<CacheItemListProps> = ({ items, onDeleteItem }) => {
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const toggleExpanded = (key: string) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(key)) {
            newExpanded.delete(key);
        } else {
            newExpanded.add(key);
        }
        setExpandedItems(newExpanded);
    };

    const copyToClipboard = async (text: string, key: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedKey(key);
            setTimeout(() => setCopiedKey(null), 2000);
        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
        }
    };

    const formatValue = (value: any): string => {
        if (typeof value === 'string') return value;
        return JSON.stringify(value, null, 2);
    };

    const getValuePreview = (value: any): string => {
        const formatted = formatValue(value);
        return formatted.length > 100 ? formatted.substring(0, 100) + '...' : formatted;
    };

    const formatTTL = (ttl?: number): string => {
        if (!ttl) return 'No expiration';
        const seconds = Math.floor(ttl / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);

        if (hours > 0) return `${hours}h ${minutes % 60}m`;
        if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
        return `${seconds}s`;
    };

    if (items.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                <Database className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No cache items</h3>
                <p className="text-gray-500">Add your first cache item using the form above.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Cache Items</h2>
                <p className="text-sm text-gray-500 mt-1">{items.length} items in cache</p>
            </div>

            <div className="divide-y divide-gray-200">
                {items.map((item) => {
                    const isExpanded = expandedItems.has(item.key);
                    const isCopied = copiedKey === item.key;

                    return (
                        <div key={item.key} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-sm font-medium text-gray-900 truncate">
                                            {item.key}
                                        </h3>
                                        <button
                                            onClick={() => copyToClipboard(item.key, item.key)}
                                            className="text-gray-400 hover:text-gray-600 transition-colors"
                                            title="Copy key"
                                        >
                                            <Copy className="h-4 w-4" />
                                        </button>
                                        {isCopied && (
                                            <span className="text-xs text-green-600 font-medium">Copied!</span>
                                        )}
                                    </div>

                                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                                        <div className="flex items-center space-x-1">
                                            <Clock className="h-3 w-3" />
                                            <span>TTL: {formatTTL(item.ttl)}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <Database className="h-3 w-3" />
                                            <span>Type: {typeof item.value}</span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 rounded-md p-3">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 min-w-0">
                                                <pre className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                                                    {isExpanded ? formatValue(item.value) : getValuePreview(item.value)}
                                                </pre>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(formatValue(item.value), item.key)}
                                                className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
                                                title="Copy value"
                                            >
                                                <Copy className="h-4 w-4" />
                                            </button>
                                        </div>

                                        {formatValue(item.value).length > 100 && (
                                            <button
                                                onClick={() => toggleExpanded(item.key)}
                                                className="mt-2 flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-700 transition-colors"
                                            >
                                                {isExpanded ? (
                                                    <>
                                                        <EyeOff className="h-3 w-3" />
                                                        <span>Show less</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Eye className="h-3 w-3" />
                                                        <span>Show more</span>
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div className="ml-4 flex-shrink-0">
                                    <button
                                        onClick={() => onDeleteItem(item.key)}
                                        className="flex items-center space-x-1 px-3 py-1.5 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        <span>Delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CacheItemList;
