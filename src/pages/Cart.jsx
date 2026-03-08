import React, { useState } from 'react';

function Cart({ cartItems }) {
  // 1. Address aur Name ke liye state
  const [userData, setUserData] = useState({
    name: '',
    address: '',
    phone: ''
  });

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const sendWhatsAppOrder = () => {
    // Validation: Agar address khali hai toh rok do
    if (!userData.name || !userData.address) {
      alert("Bhai, naam aur address toh dalo!");
      return;
    }

    const phoneNumber = "6352934558"; // Vendor ka number
    let message = `*Naya Order Aaya Hai!* 🥦%0A%0A`;
    message += `*Customer:* ${userData.name}%0A`;
    message += `*Address:* ${userData.address}%0A`;
    message += `*Phone:* ${userData.phone}%0A%0A`;
    
    message += `*Items:*%0A`;
    cartItems.forEach((item, index) => {
      message += `- ${item.name} (₹${item.price})%0A`;
    });
    
    message += `%0A*Total Bill: ₹${total}*`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="container">
      <h2>Aapka Order 🛒</h2>
      
      {/* 2. Address Form Section */}
      <div className="address-form">
        <h3>Delivery Details</h3>
        <input 
          type="text" 
          placeholder="Aapka Naam" 
          onChange={(e) => setUserData({...userData, name: e.target.value})} 
        />
        <textarea 
          placeholder="Pura Address (e.g. Plot No, Kaliyabid)" 
          onChange={(e) => setUserData({...userData, address: e.target.value})}
        />
        <input 
          type="text" 
          placeholder="Mobile Number" 
          onChange={(e) => setUserData({...userData, phone: e.target.value})} 
        />
      </div>

      {/* Cart Items List */}
      <div className="cart-list">
        {/* ... purana cart mapping code ... */}
        <button onClick={sendWhatsAppOrder} className="checkout-btn">
          Order on WhatsApp ✅
        </button>
      </div>
    </div>
  );
}

export default Cart;