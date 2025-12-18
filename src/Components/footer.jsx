import React from 'react';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer" style={{marginTop:`500px`}}>
      <div className="footer-container">
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: motorsluxury@gmail.com</p>
          <p>Phone: +998 50-030-62-80</p>
        </div>
            {/* <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
                </a>
            </div>
            </div> */}
        <div className="footer-section">
          <h3>About</h3>
          <p>We provide the best services for your needs. Contact us for more information.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
}