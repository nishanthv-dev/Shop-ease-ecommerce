import React from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  return (
    <div className="categories-page">

      <div className="categories-header">

        <p className="categories-label">SHOP BY CATEGORY </p>

        <h1>Explore Categories</h1>

        <p>Find the products you need from our different categories.</p>
    </div>


      <div className="categories-grid">

        <Link
          to="/products?category=electronics"className="category-card">

          <div className="category-icon">💻</div>

          <h2>Electronics</h2>

          <p>Mobiles, laptops and electronic accessories.</p>

          <span>View Products →</span>

        </Link>


        <Link
          to="/products?category=jewelery"className="category-card">

          <div className="category-icon">💍</div>

          <h2>Jewellery</h2>

          <p>Beautiful jewellery for every occasion.</p>

          <span>View Products →</span>

        </Link>


        <Link to="/products?category=men's clothing"className="category-card">

          <div className="category-icon">👕</div>

          <h2>Men's Clothing</h2>

          <p>Stylish clothing and fashion for men.</p>

          <span>View Products →</span>

        </Link>

        <Link
          to="/products?category=women's clothing"className="category-card">

          <div className="category-icon">👗</div>

          <h2>Women's Clothing</h2>

          <p>
            Trendy clothing and fashion for women.
          </p>

          <span>
            View Products →
          </span>

        </Link>

      </div>

    </div>
  );
}