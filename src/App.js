import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import LandingSection from './components/LandingSection';
import Shop from './components/shop';
import Checkout from './components/checkout';
import Payment from './components/payment';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>
      <div className="App">
        {/* ✅ Pass cart count to Navbar */}
        <Navbar cartCount={cartItems.length} />

        <Routes>
          <Route path="/" element={<LandingSection />} />
          <Route path="/shop" element={<Shop cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/checkout" element={<Checkout cartItems={cartItems} setCartItems={setCartItems} />} />
<Route
  path="/payment"
  element={<Payment cartItems={cartItems} setCartItems={setCartItems} />}
/>



        </Routes>
      </div>
    </Router>
  );
}

export default App;
