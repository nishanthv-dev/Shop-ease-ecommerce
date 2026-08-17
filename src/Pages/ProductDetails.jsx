import React, { useContext } from "react";
import { Link, useParams } from "react-router-dom";

import useFetch from "../hooks/useFetch";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {

  const { id } = useParams();

  const {
    data: product,
    loading,
    error
  } = useFetch(
    `https://fakestoreapi.com/products/${id}`
  );

  const { dispatch } = useContext(CartContext);


  const handleAddToCart = () => {

    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });

    alert("Product added to cart");

  };


  if (loading) {
    return (
      <div className="product-details-message">
        <h2>Loading product...</h2>
      </div>
    );
  }


  if (error) {
    return (
      <div className="product-details-message">

        <h2>Unable to fetch product.</h2>

        <Link to="/products">
          Back to Products
        </Link>

      </div>
    );
  }


  return (
    <div className="product-details-page">

      <Link
        to="/products"
        className="back-products"
      >
        ← Back to Products
      </Link>


      <div className="product-details-card">

        <div className="product-details-image">

          <img
            src={product.image}
            alt={product.title}
          />

        </div>


        <div className="product-details-info">

          <p className="details-category">
            {product.category}
          </p>

          <h1>
            {product.title}
          </h1>

          <p className="details-rating">
            ⭐ {product.rating.rate}
            {" "}
            ({product.rating.count} reviews)
          </p>

          <h2 className="details-price">
            ₹{Math.round(product.price * 85)}
          </h2>

          <p className="details-description">
            {product.description}
          </p>


          <div className="details-buttons">

            <button
              onClick={handleAddToCart}
              className="add-cart-button"
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}