import React from "react";
import "./Pages.css";

export default function About() {
  return (
    <div className="about-page">

      <div className="about-content">

        <p className="about-label">ABOUT US</p>

        <h1>About ShopEase</h1>

        <p className="about-text">
          ShopEase is a simple e-commerce website created using React.
          Our goal is to provide customers with an easy and convenient
          online shopping experience.
        </p>

        <p className="about-text">
          Customers can explore products, search for products, view
          product details, add products to the cart and complete their
          orders through our checkout process.
        </p>


        <div className="about-cards">

          <div className="about-card">
            <div className="about-icon">🛍️</div>

            <h2>Quality Products</h2>

            <p>
              We provide a variety of products for everyday needs.
            </p>
          </div>


          <div className="about-card">
            <div className="about-icon">⚡</div>

            <h2>Easy Shopping</h2>

            <p>
              Simple navigation makes it easy to find and purchase
              products.
            </p>
          </div>


          <div className="about-card">
            <div className="about-icon">❤️</div>

            <h2>Customer First</h2>

            <p>
              We focus on providing a smooth and friendly shopping
              experience.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}