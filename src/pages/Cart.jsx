import React from 'react';

function Cart({ cartItems }) {
  // Total calculate karne ka logic
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const sendWhatsAppOrder = () => {
    const phoneNumber = "6352934558"; // Yahan vendor ka number dalo
    let message = "Naya Order Aaya Hai! ✨%0A%0A";
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ₹${item.price}%0A`;
    });
    
    message += `%0A*Total Bill: ₹${total}*%0A%0ALocation: Kaliyabid, Bhavnagar`;
    
    // WhatsApp API Link
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="container">
      <h2>Aapka Bag 🛒</h2>
      {cartItems.length === 0 ? (
        <p>Bag khali hai, kuch taaza sabziyan jodiye!</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
          <hr />
          <h3>Total: ₹{total}</h3>
          <button onClick={sendWhatsAppOrder} className="checkout-btn">
            Order on WhatsApp ✅
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;