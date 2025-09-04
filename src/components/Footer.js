// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="logo">Mushfika Raisa</div>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://www.instagram.com/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            <a href="https://twitter.com/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
            <a href="https://github.com/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://scholar.google.com/citations?user=yourID" className="social-link" target="_blank" rel="noopener noreferrer"><i className="fas fa-graduation-cap"></i></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Mushfika Raisa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;