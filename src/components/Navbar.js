import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <h1 className="brand">
            AE <span>GARAGE</span>
          </h1>
        </div>

        <div className={`navbar-right ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
            <li><Link to="/shop" onClick={toggleMenu}>Shop</Link></li>
            <li>
  <button className="contact-btn" onClick={() => {
    toggleMenu();
    setShowContactModal(true);
  }}>
    Contact Us
  </button>
</li>

          </ul>

          <div className="cart-icon">
            <Link to="/checkout" onClick={toggleMenu}>
              <img
                src="https://img.icons8.com/?size=100&id=j3XI41kBOIXY&format=png&color=ffffff"
                alt="Cart"
              />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>

        <div className="menu-toggle" onClick={toggleMenu}>
          <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
        </div>
      </nav>

      {/* ✅ Contact Modal */}
      {showContactModal && (
        <div className="modal-overlay" onClick={() => setShowContactModal(false)}>
          <div className="modal-box contact-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Contact Us</h2>
            <p><strong>Email:</strong> support@aegarage.com</p>
            <p><strong>Phone:</strong> +63 912 345 6789</p>
            <p><strong>Location:</strong> Metro Manila, Philippines</p>
            <button onClick={() => setShowContactModal(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
