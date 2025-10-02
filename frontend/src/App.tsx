import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CacheDashboard from './components/CacheDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<CacheDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
