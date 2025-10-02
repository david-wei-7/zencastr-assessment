# Cache Dashboard Frontend

A modern React dashboard for monitoring and managing the cache service. Built with TypeScript, React 19, and Tailwind CSS, providing real-time visualization of cache operations and performance metrics.

## Features

- **Real-time Monitoring**: Live updates every 5 seconds
- **Interactive Dashboard**: Tabbed interface for different views
- **Cache Management**: Add, view, edit, and delete cache items
- **Performance Analytics**: Charts and statistics visualization
- **Operations Log**: Detailed log of all cache operations
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Clean, professional interface with Tailwind CSS

## Architecture

```
src/
├── components/
│   ├── CacheDashboard.tsx   # Main dashboard component
│   ├── CacheItemList.tsx    # Cache items display
│   ├── AddItemForm.tsx      # Add/edit items form
│   ├── StatsPanel.tsx       # Statistics visualization
│   └── OperationsLog.tsx    # Operations history
├── services/
│   └── api.ts              # API service layer
├── types/
│   └── index.ts            # TypeScript definitions
└── App.tsx                 # Main app component
```

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

## Production

```bash
npm run build
```

## Configuration

Set the API base URL via environment variable:

```bash
REACT_APP_API_URL=http://localhost:3001/api/cache
```

## Components

### CacheDashboard
Main dashboard component with tabbed navigation and real-time data loading.

### CacheItemList
Displays all cache items with expandable JSON values and copy functionality.

### AddItemForm
Form for adding new cache items with TTL support.

### StatsPanel
Interactive statistics panel with charts showing cache performance.

### OperationsLog
Real-time log of cache operations with filtering and search.

## Features

### Real-time Updates
- Automatic refresh every 5 seconds
- Live statistics and performance metrics
- Real-time operations log

### User Experience
- Copy-to-clipboard for keys and values
- JSON value formatting and expansion
- Responsive design for all devices
- Intuitive tabbed navigation

### Performance
- Parallel API calls for better performance
- Error handling with user-friendly messages
- Loading states and error boundaries

## Dependencies

- **React 19**: Latest React with TypeScript support
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API communication
- **Recharts**: Chart library for data visualization
- **Lucide React**: Icon library
- **React Router**: Client-side routing

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+