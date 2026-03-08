import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';

function Home({ addToCart }) {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="container">
      <div className="hero-section">
        <h1>Bhavnagar Fresh Basket 🥦</h1>
        <p>Kaliyabid ki taaza sabziyan, ab aapke ghar tak!</p>
      </div>

      <div className="filter-bar">
        <button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>Sab Kuch</button>
        <button className={filter === 'Vegetables' ? 'active' : ''} onClick={() => setFilter('Vegetables')}>Sabziyan</button>
        <button className={filter === 'Fruits' ? 'active' : ''} onClick={() => setFilter('Fruits')}>Phal</button>
      </div>

      <div className="product-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price} / {item.unit}</p>
            <button onClick={() => addToCart(item)} className="add-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;