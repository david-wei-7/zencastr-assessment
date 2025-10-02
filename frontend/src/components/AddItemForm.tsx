import React, { useState } from 'react';
import { Plus, Clock } from 'lucide-react';

interface AddItemFormProps {
    onAddItem: (key: string, value: string, ttl?: number) => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ onAddItem }) => {
    const [key, setKey] = useState('');
    const [value, setValue] = useState('');
    const [ttl, setTtl] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!key.trim() || !value.trim()) return;

        setIsSubmitting(true);
        try {
            const ttlValue = ttl ? parseInt(ttl) * 1000 : undefined; // Convert seconds to milliseconds
            await onAddItem(key.trim(), value.trim(), ttlValue);
            setKey('');
            setValue('');
            setTtl('');
        } catch (error) {
            // Error handling is done in parent component
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center space-x-2 mb-4">
                <Plus className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Add Cache Item</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="key" className="block text-sm font-medium text-gray-700 mb-1">
                            Key *
                        </label>
                        <input
                            type="text"
                            id="key"
                            value={key}
                            onChange={(e) => setKey(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter cache key"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-1">
                            Value *
                        </label>
                        <input
                            type="text"
                            id="value"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter cache value"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="ttl" className="block text-sm font-medium text-gray-700 mb-1">
                            TTL (seconds)
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                id="ttl"
                                value={ttl}
                                onChange={(e) => setTtl(e.target.value)}
                                className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Optional TTL"
                                min="1"
                            />
                            <Clock className="absolute right-2 top-2.5 h-4 w-4 text-gray-400" />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Leave empty for no expiration</p>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={isSubmitting || !key.trim() || !value.trim()}
                        className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isSubmitting ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                            <Plus className="h-4 w-4" />
                        )}
                        <span>{isSubmitting ? 'Adding...' : 'Add Item'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddItemForm;
