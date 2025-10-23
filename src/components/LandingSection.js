import React from 'react';
import './LandingSection.css';
import bgImage from '../assets/images/SUPRABG.jpg';
import turbo from '../assets/images/turbo.png';
import wheel from '../assets/images/TE37.png';
import intercooler from '../assets/images/greddyintercooler.png';
import exhaust from '../assets/images/freeflowmuffler.png';
import airfilter from '../assets/images/knintake.png';
import sideCar from '../assets/images/ae101.png';
import engine from '../assets/images/engine.png';
import bccoils from '../assets/images/bccoils.png';
import wnt from '../assets/images/wnt.png';
import cfhood from '../assets/images/cfhood.png';
import clutchassem from '../assets/images/clutchassem.png';
import novsight from '../assets/images/novsight.png';
import offerBg from '../assets/images/whatweoffer.png';
import sideAE from '../assets/images/4afeae101.jpg';
import AE from '../assets/images/ae101GLI.jpg';


function LandingSection() {
  return (
    <>
      <section className="landing" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="overlay">
          <div className="hero-content">
            <h1>AE <span>GARAGE</span></h1>
            <div className="parts-row">
              <img src={turbo} alt="Turbo" />
              <img src={wheel} alt="Wheel" />
              <img src={intercooler} alt="Intercooler" />
              <img src={exhaust} alt="Exhaust" />
              <img src={airfilter} alt="Air Filter" />
            </div>
          </div>
        </div>

        <div className="scroll-prompt">
          <span>Scroll to explore</span>
          <div className="arrow">&#8595;</div>
        </div>
      </section>

<section
  className="about-section"
  id="about"
  style={{
    backgroundImage: `url(${sideAE})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>

      <div className="about-header">
        <h1 className="about-title">
          Discover <span>AE Garage</span>
        </h1>
        <p className="about-subtitle">
          Precision. Passion. Performance — built into every part we offer.
        </p>
      </div>

      <div className="about-container">
        <div className="about-block">
          <div className="about-image">
            <img src={AE} alt="Front view of AE101"className='aegli' />
          </div>
          <div className="about-text">
            <h2> What is <span className="ae-white">AE</span> <span className="garage-red">GARAGE</span>?</h2>

            <p>
              Named after the owner’s car chassis code <strong>AE101</strong>, AE Garage is your
              trusted source for <strong>replacement</strong>, <strong>performance</strong>, and
              <strong> styling</strong> parts. Whether you’re a car enthusiast or a daily driver,
              we deliver dependable products at fair prices — backed by warranty and authenticity.
            </p>
            <p>
              With <strong>AE Garage</strong>, you can shop confidently knowing every item is
              genuine and every purchase supports your build — no scams, no compromises.
            </p>
          </div>
        </div>

        <div className="about-block reverse">
          <div className="about-image glow-image">
            <img src={sideCar} alt="Side view of AE101" />
          </div>
          <div className="about-text">
            <h2> Why Choose <span className="ae-white">AE</span> <span className="garage-red">GARAGE</span>?</h2>
            <ul>
              <li>• Quality-assured aftermarket and OEM parts</li>
              <li>• Fast, reliable nationwide shipping</li>
              <li>• Competitive pricing and exclusive deals</li>
              <li>• Passionate community of car owners</li>
              <li>• Expert support from tuners and mechanics</li>
            </ul>
          </div>
        </div>
      </div>
    </section>


  <section className="offer-section" id="offer" style={{ backgroundImage: `url(${offerBg})` }}>
<div className="offer-header">
  <h1 className="offer-title">What We Offer</h1>
  <p className="arrow-link">
  Visit our store <span className="arrow-icon">→</span>
</p>

</div>

  <div className="offer-grid">
    <div className="offer-card">
      <img src={engine} alt="Performance Upgrades" />
      <h3>Performance Upgrades</h3>
    </div>
    <div className="offer-card">
      <img src={bccoils} alt="Suspension & Handling" />
      <h3>Suspension & Handling</h3>
    </div>
    <div className="offer-card">
      <img src={wnt} alt="Wheels and Tires" />
      <h3>Wheels & Tires</h3>
    </div>
    <div className="offer-card">
      <img src={cfhood} alt="Body Styling" />
      <h3>Body Styling</h3>
    </div>
    <div className="offer-card">
      <img src={clutchassem} alt="Replacement Parts" />
      <h3>Replacement Parts</h3>
    </div>
    <div className="offer-card">
      <img src={novsight} alt="Electronics" />
      <h3>Electronics</h3>
    </div>
  </div>
</section>

<section className="flash-sale-section" id="flash-sale">
  <div className="flash-sale-content">
    <h1 className="flash-title">FLASH SALE!</h1>
    <div className="flash-countdown">ENDS IN: 23:59:59</div>
    <p className="flash-subtitle">
      Exclusive deals on our best aftermarket parts. Limited time only!
    </p>

    <div className="flash-parts-row">
      <img src={exhaust} alt="Exhaust Tip" />
      <img src={airfilter} alt="Air Filter" />
      <img src={intercooler} alt="Intercooler" />
      <img src={wheel} alt="Alloy Wheel" />
      <img src={turbo} alt="Turbocharger" />
    </div>

    <h2 className="shop-now">SHOP NOW!</h2>
    <p className="shop-link">Click here to Shop</p>
  </div>
</section>



    </>
  );
}

export default LandingSection;
