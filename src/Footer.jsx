import React, { Component } from "react";
import "./styles.css";

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <div className="footer-top">
       
          <div className="footer-logo">
            <img
              src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"
              alt="KFC Logo"
            />
          </div>

          <div className="footer-links">
            <div>
              <h4>KFC India</h4>
              <ul>
                <li>About KFC</li>
                <li>KFC Care</li>
                <li>Careers</li>
                <li>Our Golden Past</li>
                <li>Responsible Disclosure</li>
              </ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul>
                <li>Terms and Conditions</li>
                <li>Privacy Policy</li>
                <li>Disclaimer</li>
                <li>Caution Notice</li>
              </ul>
            </div>
            <div>
              <h4>KFC Food</h4>
              <ul>
                <li>Menu</li>
                <li>Order Lookup</li>
                <li>Gift Card</li>
                <li>Nutrition & Allergen</li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li>Get Help</li>
                <li>Contact Us</li>
                <li>KFC Feedback</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4>
                <span role="img" aria-label="location">📍</span> Find A KFC
              </h4>
              <div className="store-links">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                />
                <img
                  src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill"
                  alt="App Store"
                />
              </div>
            </div>
          </div>
        </div>

     
        <div className="footer-bottom">
          <p>© KFC Corporation 2025 All rights reserved</p>
          <div className="social-icons">
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-twitter"></i>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;