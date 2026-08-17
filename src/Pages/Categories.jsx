import React from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  return (
    <div className="categories-page">

      <div className="categories-header">

        <p className="categories-label">
          SHOP BY CATEGORY
        </p>

        <h1>
          Explore Categories
        </h1>

        <p>
          Find the products you need from our different categories.
        </p>

      </div>


      <div className="categories-grid">

        <Link
          to="/products?category=beauty"
          className="category-card"
        >

          <div className="category-icon">💄</div>

          <h2>
            Beauty
          </h2>

          <p>
            Beauty and personal care products.
          </p>

          <span>
            View Products →
          </span>

        </Link>


        <Link
          to="/products?category=fragrances"
          className="category-card"
        >

          <div className="category-icon">🌸</div>

          <h2>
            Fragrances
          </h2>

          <p>
            Find fragrances for every occasion.
          </p>

          <span>
            View Products →
          </span>

        </Link>


        <Link
          to="/products?category=furniture"
          className="category-card"
        >

          <div className="category-icon">🛋️</div>

          <h2>
            Furniture
          </h2>

          <p>
            Stylish furniture for your home.
          </p>

          <span>
            View Products →
          </span>

        </Link>


        <Link
          to="/products?category=groceries"
          className="category-card"
        >

          <div className="category-icon">🛒</div>

          <h2>
            Groceries
          </h2>

          <p>
            Everyday grocery products at great prices.
          </p>

          <span>
            View Products →
          </span>

        </Link>


        <Link
          to="/products?category=smartphones"
          className="category-card"
        >

          <div className="category-icon">📱</div>

          <h2>
            Smartphones
          </h2>

          <p>
            Latest smartphones and mobile products.
          </p>

          <span>
            View Products →
          </span>

        </Link>


        <Link
          to="/products?category=laptops"
          className="category-card"
        >

          <div className="category-icon">💻</div>

          <h2>
            Laptops
          </h2>

          <p>
            Laptops for work, study and everyday use.
          </p>

          <span>
            View Products →
          </span>

        </Link>

      </div>

    </div>
  );
}