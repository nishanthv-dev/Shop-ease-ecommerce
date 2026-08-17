import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

export default function Cart() {

  const {
    cart,
    dispatch
  } = useContext(CartContext);


  const handleRemove = (id) => {

    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id
    });

  };


  const handleClear = () => {

    dispatch({
      type: "CLEAR_CART"
    });

  };


  return (
    <div className="page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">

          <h2>Your cart is empty.</h2>

          <p>
            Add some products to your cart.
          </p>

        </div>

      ) : (

        <div>

          <div className="cart-container">

            {cart.map((product) => (

              <div
                className="cart-item"
                key={product.id}
              >

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <div>

                  <h2>
                    {product.title}
                  </h2>

                  <p>
                    ₹{Math.round(product.price * 85)}
                  </p>

                  <button
                    onClick={() =>
                      handleRemove(product.id)
                    }
                    className="remove-button"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>


          <button
            onClick={handleClear}
            className="clear-button"
          >
            Clear Cart
          </button>


          <Link
            to="/checkout"
            className="proceed-checkout-button"
          >
            Proceed to Checkout
          </Link>

        </div>

      )}

    </div>
  );
}