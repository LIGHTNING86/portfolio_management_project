import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HelpLayout from './layouts/HelpLayout'; // NEW LAYOUT
import DashboardPage from './pages/DashboardPage';
import HoldingsPage from './pages/HoldingsPage';
import OrdersPage from './pages/OrdersPage';
import StockDetailsPage from './pages/StockDetailsPage';
import MarketMoversPage from './pages/MarketMoversPage';
import WatchlistPage from './pages/WatchlistPage';
import HelpCenterPage from './pages/HelpCenterPage'; // NEW PAGE
import FaqPage from './pages/FaqPage'; // NEW PAGE
import BlogListPage from './pages/BlogListPage'; // NEW PAGE
import BlogPostPage from './pages/BlogPostPage'; // NEW PAGE

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Application Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/holdings" element={<HoldingsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/stock/:ticker" element={<StockDetailsPage />} />
          <Route path="/market-movers" element={<MarketMoversPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
        </Route>
        
        {/* Help & Support Routes */}
        <Route path="/help" element={<HelpLayout />}>
          <Route index element={<HelpCenterPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="blog" element={<BlogListPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;