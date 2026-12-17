import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ProductOrderPage from './pages/ProductOrderPage';
import AdminLoginPage from './pages/AdminLoginPage';
import OrderRequestsPage from './pages/OrderRequestsPage';
import NotFound from './pages/NotFound';
import Header from './components/Header';
import Footer from './components/Footer';

const App = () => {
  return (
    <Router>
      {/* Global layout wrapper */}
      <>
        <Header />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products/:id" element={<ProductOrderPage />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/order-requests" element={<OrderRequestsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </>
    </Router>
  );
};

export default App;
