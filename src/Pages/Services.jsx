import React from "react";
import "./Pages.css";

export default function Services() {
  return (
    <div className="services-page">

      <div className="services-content">

        <p className="services-label">WHAT WE OFFER</p>

        <h1>Our Services</h1>

        <p className="services-text">
          ShopEase provides a simple and convenient online shopping
          experience for all our customers.
        </p>


        <div className="services-cards">

          <div className="services-card">

            <div className="services-icon">
              🚚
            </div>

            <h2>Fast Delivery</h2>

            <p>
              Get your products delivered quickly and safely
              to your doorstep.
            </p>

          </div>


          <div className="services-card">

            <div className="services-icon">
              🔒
            </div>

            <h2>Secure Shopping</h2>

            <p>
              Enjoy a safe and secure shopping experience
              with ShopEase.
            </p>

          </div>


          <div className="services-card">

            <div className="services-icon">
              🎧
            </div>

            <h2>Customer Support</h2>

            <p>
              Our support team is available to help you
              with your shopping needs.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}