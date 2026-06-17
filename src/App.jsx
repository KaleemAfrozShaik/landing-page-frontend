import React, { useState } from 'react';
import './App.css';

function App() {
  const [showPromo, setShowPromo] = useState(false);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    alert('Thank you! Your message has been sent successfully.');
  };

  return (
    <div>
      <nav>
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#promo">Promo</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="container">
        <section id="hero" className="hero">
          <h1>Welcome to My Website</h1>
          <p>This is a super simple landing page built on Day 1 of learning React!</p>
          <button className="cta-button" onClick={() => alert('Thanks for clicking!')}>
            Click Me
          </button>
        </section>

        <section id="about">
          <h2>About Us</h2>
          <p>
            We are learning React! React is a JavaScript library for building user interfaces.
            It uses components, state, and props to make websites interactive and fun.
          </p>
        </section>

        <section id="services">
          <h2>Our Services</h2>
          <ul>
            <li>Web Development for Beginners</li>
            <li>React Crash Courses</li>
            <li>Simple CSS Layout Design</li>
          </ul>
        </section>

        <section id="promo" className="promo-box">
          <h2>Special Discount!</h2>
          <p>Click the button below to reveal your secret discount code.</p>
          
          <button className="promo-button" onClick={() => setShowPromo(!showPromo)}>
            {showPromo ? 'Hide Code' : 'Reveal Code'}
          </button>

          {showPromo && (
            <div className="promo-code">
              CODE: REACTNEWBIE100
            </div>
          )}
        </section>

        <section id="contact">
          <h2>Contact Us</h2>
          <p>Send us a quick message below:</p>
          <form onSubmit={handleContactSubmit} className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="3" required></textarea>
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </section>
      </div>

      <footer>
        <p>© 2026 My First React Page. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
