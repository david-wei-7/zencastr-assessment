# Cache Service Backend

A high-performance, in-memory caching service built with Node.js, TypeScript, and Express. This service provides Redis-like functionality with advanced features including TTL support, multiple eviction policies, and comprehensive monitoring.

## Features

- **In-Memory Storage**: Fast key-value storage using JavaScript Map
- **TTL Support**: Automatic expiration of cache entries
- **Eviction Policies**: LRU, LFU, and FIFO eviction strategies
- **Performance Monitoring**: Real-time statistics and operation logging
- **RESTful API**: Comprehensive HTTP API with proper error handling
- **Security**: Rate limiting, CORS protection, and input validation
- **Health Monitoring**: Built-in health check endpoints

## Architecture

```
src/
├── services/
│   └── CacheService.ts      # Core cache implementation
├── routes/
│   └── cache.ts            # API route handlers
├── types/
│   └── index.ts            # TypeScript definitions
└── index.ts                # Express server setup
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm run build
npm start
```

## API Endpoints

### Cache Operations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cache` | Get all cache keys |
| GET | `/api/cache/:key` | Get specific cache item |
| POST | `/api/cache` | Create new cache item |
| PUT | `/api/cache/:key` | Update existing cache item |
| DELETE | `/api/cache/:key` | Delete specific cache item |
| DELETE | `/api/cache` | Clear all cache items |

### Monitoring

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cache/stats` | Get cache statistics |
| GET | `/api/cache/operations` | Get recent operations log |
| GET | `/health` | Health check endpoint |

## Configuration

The cache service can be configured through the CacheService constructor:

```typescript
const cacheService = new CacheService({
    maxSize: 1000,           // Maximum number of items
    defaultTTL: 300000,      // Default TTL in milliseconds
    evictionPolicy: 'LRU',   // 'LRU' | 'LFU' | 'FIFO'
    enableStats: true        // Enable statistics tracking
});
```

## Environment Variables

- `PORT`: Server port (default: 3001)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:3000)

## Testing

```bash
npm test
```

## Performance

- **Memory Usage**: Estimated based on key/value sizes
- **Eviction**: Automatic when cache reaches size limits
- **Cleanup**: Expired items cleaned every minute
- **Rate Limiting**: 1000 requests per 15 minutes per IP

## Security

- **Helmet.js**: Security headers and protection
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Protection against abuse
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Secure error responses without information leakage
