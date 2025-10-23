import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './checkout.css';

function Checkout({ cartItems, setCartItems }) {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState(cartItems.map(() => 1));

  const handleQuantityChange = (index, delta) => {
    setQuantities((prev) =>
      prev.map((qty, i) => (i === index ? Math.max(1, qty + delta) : qty))
    );
  };

  const handleRemoveItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    const updatedQuantities = quantities.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    setQuantities(updatedQuantities);
  };

const handleProceedToPayment = () => {
  const cartWithQuantities = cartItems.map((item, i) => ({
    ...item,
    qty: quantities[i],
  }));

  sessionStorage.setItem('cartWithQuantities', JSON.stringify(cartWithQuantities));
  setCartItems(cartWithQuantities);

  navigate('/payment');
};



  const subtotal = cartItems.reduce(
    (sum, item, i) => sum + item.price * quantities[i],
    0
  );

  return (
    <section className="checkout-section">
      <h1 className="checkout-title">My Cart</h1>
      <p className="checkout-subtitle">
        Almost there! Review your items and continue to checkout.
      </p>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="checkout-grid">
          {/* Left: Cart Items */}
          <div className="cart-items-column">
            {cartItems.map((item, index) => (
              <div className="cart-card" key={index}>
                <img src={item.image} alt={item.name} />
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p className="cart-price">₱{item.price.toLocaleString()}</p>
                  <p className="cart-stock">In Stock</p>

                  <div className="quantity-box">
                    <button onClick={() => handleQuantityChange(index, -1)}>-</button>
                    <span>{quantities[index]}</span>
                    <button onClick={() => handleQuantityChange(index, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => handleRemoveItem(index)}>
                  Remove from Cart
                </button>
              </div>
            ))}
          </div>

          {/* Right: Summary */}
          <div className="checkout-summary-column">
            <div className="checkout-summary">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₱{subtotal.toLocaleString()}</span>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-line total">
                <span>Total</span>
                <span>₱{subtotal.toLocaleString()}</span>
              </div>

              <div className="checkout-actions">
                <button onClick={handleProceedToPayment}>Proceed to Payment</button>
                <button onClick={() => navigate('/shop')}>Continue Shopping</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Checkout;
