import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}

      <div className="home-hero">

        <div className="home-content">

          <p className="home-label">
            WELCOME TO SHOPEASE
          </p>

          <h1>
            Everything You Need,
            <br />
            All in One Place
          </h1>

          <p className="home-description">
            Discover quality products at affordable prices.
            Shop easily, explore our collections and find
            products you'll love.
          </p>

          <div className="home-buttons">

            <Link
              to="/products"
              className="home-shop-button"
            >
              Shop Now
            </Link>

            <Link
              to="/categories"
              className="home-category-button"
            >
              Browse Categories
            </Link>

          </div>

        </div>


        <div className="home-image">

          <div className="shopping-icon">
            🛍️
          </div>

          <p>
            Shop Smart. Shop Easy.
          </p>

        </div>

      </div>


      {/* Features */}

      <div className="home-features">

        <div className="feature-card">

          <div className="feature-icon">
            🚚
          </div>

          <div>
            <h3>Fast Delivery</h3>

            <p>
              Quick and safe delivery to your doorstep.
            </p>
          </div>

        </div>


        <div className="feature-card">

          <div className="feature-icon">
            🔒
          </div>

          <div>
            <h3>Secure Shopping</h3>

            <p>
              Safe and reliable online shopping experience.
            </p>
          </div>

        </div>


        <div className="feature-card">

          <div className="feature-icon">
            ⭐
          </div>

          <div>
            <h3>Quality Products</h3>

            <p>
              Explore products selected for our customers.
            </p>
          </div>

        </div>

      </div>


      {/* Shopping Section */}

      <div className="home-bottom">

        <div>

          <p className="home-label">
            START SHOPPING
          </p>

          <h2>
            Find something you'll love
          </h2>

          <p>
            Browse our collection and discover products
            across different categories.
          </p>

        </div>

        <Link
          to="/products"
          className="home-explore-button"
        >
          Explore Products →
        </Link>

      </div>

    </div>
  );
}