import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {

  return (
    <div className="product-item">

      <div className="product-image-box">

        <img src={product.thumbnail} alt={product.title} />

      </div>

      <div className="product-info">

        <p className="product-category">{product.category}</p>

        <h2>{product.title}</h2>

        <div className="product-bottom">

          <span className="product-price">₹{Math.round(product.price * 85)}</span>

          <span className="product-rating">⭐ {product.rating.rate}</span>

        </div>


        <Link to={`/products/${product.id}`}className="view-button">View Details</Link>

      </div>

    </div>
  );
}