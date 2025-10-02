# Cache Service Dashboard

A production-ready, in-memory caching service with a modern web dashboard. Built with TypeScript, Node.js, Express, and React, providing Redis-like functionality with advanced monitoring and management capabilities.

## Overview

This project implements a comprehensive caching solution consisting of:

- **Backend Service**: High-performance in-memory cache with TTL support, eviction policies, and monitoring
- **Frontend Dashboard**: Modern React interface for cache management and performance visualization
- **RESTful API**: Complete HTTP API with comprehensive error handling and security

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:david-wei-7/zencastr-assessment.git
   cd zencastr-assessment
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Start the services**
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev
   
   # Frontend (Terminal 2)
   cd frontend
   npm start
   ```

4. **Access the application**
   - Frontend Dashboard: http://localhost:3000
   - Backend API: http://localhost:3001
   - Health Check: http://localhost:3001/health

## Architecture

### Backend Architecture
```
backend/
├── src/
│   ├── services/
│   │   └── CacheService.ts      # Core cache implementation
│   ├── routes/
│   │   └── cache.ts            # API route handlers
│   ├── types/
│   │   └── index.ts            # TypeScript definitions
│   └── index.ts                # Express server setup
├── package.json
└── tsconfig.json
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/
│   │   ├── CacheDashboard.tsx   # Main dashboard
│   │   ├── CacheItemList.tsx    # Items display
│   │   ├── AddItemForm.tsx      # Add/edit form
│   │   ├── StatsPanel.tsx       # Statistics
│   │   └── OperationsLog.tsx    # Operations log
│   ├── services/
│   │   └── api.ts              # API service
│   ├── types/
│   │   └── index.ts            # TypeScript definitions
│   └── App.tsx                 # Main app
├── package.json
└── tailwind.config.js
```

## Features

### Backend Features
- **In-Memory Storage**: Fast key-value storage using JavaScript Map
- **TTL Support**: Automatic expiration of cache entries
- **Eviction Policies**: LRU, LFU, and FIFO eviction strategies
- **Performance Monitoring**: Real-time statistics and operation logging
- **RESTful API**: Comprehensive HTTP API with proper error handling
- **Security**: Rate limiting, CORS protection, and input validation
- **Health Monitoring**: Built-in health check endpoints

### Frontend Features
- **Real-time Monitoring**: Live updates every 5 seconds
- **Interactive Dashboard**: Tabbed interface for different views
- **Cache Management**: Add, view, edit, and delete cache items
- **Performance Analytics**: Charts and statistics visualization
- **Operations Log**: Detailed log of all cache operations
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Clean, professional interface with Tailwind CSS

## API Documentation

### Base URL
```
http://localhost:3001/api/cache
```

### Cache Operations

#### Get All Keys
```http
GET /api/cache
```

#### Get Cache Item
```http
GET /api/cache/:key
```

#### Create Cache Item
```http
POST /api/cache
Content-Type: application/json

{
  "key": "my-key",
  "value": "my-value",
  "ttl": 300000
}
```

#### Update Cache Item
```http
PUT /api/cache/:key
Content-Type: application/json

{
  "value": "updated-value",
  "ttl": 600000
}
```

#### Delete Cache Item
```http
DELETE /api/cache/:key
```

#### Clear All Items
```http
DELETE /api/cache
```

### Monitoring Endpoints

#### Get Statistics
```http
GET /api/cache/stats
```

#### Get Operations Log
```http
GET /api/cache/operations?limit=50
```

#### Health Check
```http
GET /health
```

## Configuration

### Backend Configuration
```typescript
const cacheService = new CacheService({
    maxSize: 1000,           // Maximum number of items
    defaultTTL: 300000,      // Default TTL in milliseconds
    evictionPolicy: 'LRU',   // 'LRU' | 'LFU' | 'FIFO'
    enableStats: true        // Enable statistics tracking
});
```

### Environment Variables
```bash
# Backend
PORT=3001
FRONTEND_URL=http://localhost:3000

# Frontend
REACT_APP_API_URL=http://localhost:3001/api/cache
```

## Development

### Backend Development
```bash
cd backend
npm run dev          # Start with hot reload
npm run build        # Build for production
npm test            # Run tests
npm run lint        # Run linter
```

### Frontend Development
```bash
cd frontend
npm start           # Start development server
npm run build       # Build for production
npm test           # Run tests
```

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Performance

- **Memory Usage**: Estimated based on key/value sizes
- **Eviction**: Automatic when cache reaches size limits
- **Cleanup**: Expired items cleaned every minute
- **Rate Limiting**: 1000 requests per 15 minutes per IP
- **Real-time Updates**: Frontend refreshes every 5 seconds

## Security

- **Helmet.js**: Security headers and protection
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Protection against abuse and DoS attacks
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Secure error responses without information leakage

## Deployment

### Docker Support
```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3001
CMD ["npm", "start"]
```

### Environment Variables
```bash
# Production
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-frontend-domain.com
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue on GitHub or contact the development team.