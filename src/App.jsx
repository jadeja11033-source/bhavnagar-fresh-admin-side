import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import './App.css';



function App() {
  // 1. Cart State: Isme saari sabziyan aur phal save honge
  const [cart, setCart] = useState([]);

  // 2. Add to Cart Function: Naya item purani list mein jodne ke liye
  const addToCart = (product) => {
    // Spread operator use karke purana data aur naya item merge kar rahe hain
    setCart([...cart, product]);
    
    // User ko feedback dene ke liye alert (Baad mein ise sundar banayenge)
    alert(`${product.name} bag mein add ho gaya!`);
  };

  return (
    <Router>
      {/* 3. Navbar: Ise Routes ke bahar rakha hai taaki ye har page par dikhe */}
      <Navbar cartCount={cart.length} />

      <div className="main-content">
        <Routes>
          {/* 4. Home Route: Yahan hum addToCart function ko prop ki tarah bhej rahe hain */}
          <Route 
            path="/" 
            element={<Home addToCart={addToCart} />} 
          />
          
          {/* Future mein Cart aur Checkout page yahan aayenge */}
          <Route path="/cart" element={<Cart cartItems={cart} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;