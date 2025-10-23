import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './shop.css';

// ✅ Import product images
import turbo from '../assets/images/turbo.png';
import bccoils from '../assets/images/bccoils.png';
import wheel from '../assets/images/TE37.png';
import cfhood from '../assets/images/cfhood.png';
import clutchassem from '../assets/images/clutchassem.png';
import novsight from '../assets/images/novsight.png';
import champi from '../assets/images/Champiro-SX2.png';
import frntctrlarm from '../assets/images/frntctrlarm.jpg';
import brace from '../assets/images/4ptbrace.jpg';
import mitsuba from '../assets/images/mitsuba.jpg';
import strut from '../assets/images/strut.jpg';
import camber from '../assets/images/camber.jpg';
import ce from '../assets/images/ce28.png';
import rpf from '../assets/images/rpf1.png';
import hks from '../assets/images/hks.png';
import greddy from '../assets/images/greddyintercooler.png';
import blitz from '../assets/images/blitz.png';
import tein from '../assets/images/TEIN.jpg';
import zigen from '../assets/images/5zig.png';
import nrg from '../assets/images/nrg.png';
import cfs from '../assets/images/cfskirt.png';
import cfl from '../assets/images/tecno.png';
import neova from '../assets/images/neova.png';
import support from '../assets/images/enginesupp.png';
import endless from '../assets/images/endless.png';
import walbro from '../assets/images/walbro.png';
import sirius from '../assets/images/sirius.png';
import defi from '../assets/images/defi.jpg';

const categories = [
  'Performance Upgrades',
  'Suspension & Handling',
  'Wheels & Tires',
  'Body Styling',
  'Replacement Parts',
  'Electronics',
];

const products = [
  { name: 'Tomei Turbocharger Kit', category: 'Performance Upgrades', image: turbo, price: 28999 },
  { name: 'HKS BOV - SSQV Blow Off Valve', category: 'Performance Upgrades', image: hks, price: 16999 },
  { name: 'Greddy Intercooler', category: 'Performance Upgrades', image: greddy, price: 21999 },
  { name: 'Blitz Supercharger Compressor', category: 'Performance Upgrades', image: blitz, price: 159999 },

  { name: 'BC Racing Coilovers', category: 'Suspension & Handling', image: bccoils, price: 46999 },
  { name: 'Tein Lowering Springs', category: 'Suspension & Handling', image: tein, price: 26999 },
  { name: 'Front Lower Control Arm', category: 'Suspension & Handling', image: frntctrlarm, price: 8599 },
  { name: 'Middle Lower 4-Point Brace', category: 'Suspension & Handling', image: brace, price: 18999 },
  { name: 'Front Strut Bar', category: 'Suspension & Handling', image: strut, price: 17999 },
  { name: 'Camber Kit', category: 'Suspension & Handling', image: camber, price: 19999 },

  { name: 'ADVAN Neova', category: 'Wheels & Tires', image: neova, price: 14899 },
  { name: 'Champiro SX2', category: 'Wheels & Tires', image: champi, price: 4599 },
  { name: 'Volk Rays TE37 Bronze Wheels', category: 'Wheels & Tires', image: wheel, price: 159999 },
  { name: 'Volk Rays CE28N Bronze Wheels', category: 'Wheels & Tires', image: ce, price: 139999 },
  { name: 'Enkei RPF1 Wheels', category: 'Wheels & Tires', image: rpf, price: 67999 },
  { name: '5Zigen FN01R-C', category: 'Wheels & Tires', image: zigen, price: 57999 },

  { name: 'Seibon Carbon Fiber Hood', category: 'Body Styling', image: cfhood, price: 24999 },
  { name: 'NRG Carbon Fiber Wing', category: 'Body Styling', image: nrg, price: 36999 },
  { name: 'Zebulon Carbon Fiber Sideskirt', category: 'Body Styling', image: cfs, price: 11999 },
  { name: 'Tecnocraft Carbon Fiber Lip', category: 'Body Styling', image: cfl, price: 14599 },

  { name: 'Exedy Racing Clutch', category: 'Replacement Parts', image: clutchassem, price: 8999 },
  { name: 'Racing Beat Engine Mount', category: 'Replacement Parts', image: support, price: 13999 },
  { name: 'Endless Brake Pads', category: 'Replacement Parts', image: endless, price: 17999 },
  { name: 'Walbro Fuel Pump', category: 'Replacement Parts', image: walbro, price: 14999 },

  { name: 'Novsight LED Kit', category: 'Electronics', image: novsight, price: 2999 },
  { name: 'Mitsuba Dolce Arena III Horn', category: 'Electronics', image: mitsuba, price: 16999 },
  { name: 'TRUST Greddy Sirius Vision', category: 'Electronics', image: sirius, price: 28999 },
  { name: 'Defi OBD2 Gauge', category: 'Electronics', image: defi, price: 13999 },
];

function Shop({ cartItems, setCartItems }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
    navigate('/checkout');
  };

  return (
    <>
      <Navbar cartCount={cartItems.length} />
      <section className="shop-section">
        <div className="shop-header">
          <h1>Shop AE Garage</h1>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="shop-search"
          />
          <div className="shop-categories">
            <button
              className={selectedCategory === 'All' ? 'active' : ''}
              onClick={() => setSelectedCategory('All')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? 'active' : ''}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-grid">
          {filteredProducts.map((product, index) => (
            <div className="shop-card" key={index}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="shop-category">{product.category}</p>
              <p className="shop-price">₱{product.price.toLocaleString()}</p>
              <button className="add-to-cart" onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Shop;
