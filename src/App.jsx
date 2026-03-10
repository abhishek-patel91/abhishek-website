import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Store from './pages/Store';
import Solutions from './pages/Solutions';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';

import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/store" element={<Store />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
            <Footer />
            <Cart />
          </div>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
