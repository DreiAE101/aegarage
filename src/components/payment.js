import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './payment.css';

function Payment({ cartItems, setCartItems }) {
  const subtotal = cartItems.reduce((sum, item) => {
  const price = item.price ?? 0;
  const quantity = item.qty ?? 1;
  return sum + price * quantity;
}, 0);

    
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);


const generateOrderNumber = () => {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `ORD-${random}`;
};


  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(value.includes('@gmail.com') ? '' : 'Email must be a @gmail.com address');
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const isValid = /^[0-9]{0,11}$/.test(value);
    setPhone(value);
    setPhoneError(isValid ? '' : 'Phone must be numeric and up to 11 digits');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!email || !phone || emailError || phoneError) return;

    sessionStorage.removeItem('cartWithQuantities'); // ✅ Clear sessionStorage
    setCartItems([]); // ✅ Clear React state
    setShowSuccessModal(true);
  };

  return (
    <section className="payment-section">
      <h1 className="payment-title"> Payment Details</h1>
      <p className="payment-subtitle">Fill out your contact and shipping info to complete your order.</p>

      <div className="payment-grid">
        {/* Left: Form */}
        <form className="payment-form">
          <h2>Contact Information</h2>
          <input type="text" placeholder="First Name" required />
          <input type="text" placeholder="Last Name" required />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmailChange}
            required
          />
          {emailError && <p className="error-text">{emailError}</p>}

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={handlePhoneChange}
            required
          />
          {phoneError && <p className="error-text">{phoneError}</p>}

          <h2>Shipping Address</h2>
          <input type="text" placeholder="Street Address" required />
          <input type="text" placeholder="City" required />
          <select required>
            <option value="">Select Region</option>
            <option value="NCR">NCR</option>
            <option value="CAR">CAR</option>
            <option value="Region I">Region I - Ilocos</option>
            <option value="Region II">Region II - Cagayan Valley</option>
            <option value="Region III">Region III - Central Luzon</option>
            <option value="Region IV-A">Region IV-A - CALABARZON</option>
            <option value="Region IV-B">Region IV-B - MIMAROPA</option>
            <option value="Region V">Region V - Bicol</option>
            <option value="Region VI">Region VI - Western Visayas</option>
            <option value="Region VII">Region VII - Central Visayas</option>
            <option value="Region VIII">Region VIII - Eastern Visayas</option>
            <option value="Region IX">Region IX - Zamboanga Peninsula</option>
            <option value="Region X">Region X - Northern Mindanao</option>
            <option value="Region XI">Region XI - Davao</option>
            <option value="Region XII">Region XII - SOCCSKSARGEN</option>
            <option value="Region XIII">Region XIII - Caraga</option>
            <option value="BARMM">BARMM</option>
          </select>
          <input type="text" placeholder="ZIP Code" required />

          <h2>Payment Method</h2>
          <select required>
            <option value="">Select Payment Method</option>
            <option value="cod">Cash on Delivery</option>
            <option value="ewallet">E-Wallets</option>
            <option value="bank">Bank Transfer</option>
          </select>
        </form>

        {/* Right: Summary */}
        <div className="payment-summary">
          <h2>Order Summary</h2>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <div className="summary-item" key={index}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <p>Qty: {item.qty}</p>
                    <p>₱{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                </div>
              ))}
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
              <button className="place-order-btn" onClick={handlePlaceOrder}>
                Place Order
              </button>
            </>
          )}
        </div>
      </div>

     {showSuccessModal && (
  <div className="modal-overlay">
    <div className="modal-box">
      <h2>Order Placed!</h2>
      <p>Thank you for shopping with us.</p>
      <p>Your order number is <strong>{generateOrderNumber()}</strong></p>
      <div className="modal-actions">
        <button onClick={() => navigate('/')}>Back to Home</button>
        <button onClick={() => navigate('/shop')}>Continue Shopping</button>
      </div>
    </div>
  </div>
)}

    </section>
  );
}

export default Payment;
