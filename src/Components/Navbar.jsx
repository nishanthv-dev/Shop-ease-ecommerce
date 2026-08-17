import React, { useContext } from "react";
import { NavLink } from "react-router-dom";

import { CartContext } from "../context/CartContext";

export default function Navbar() {

  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">

      <h2>🛍️ ShopEase</h2>

      <div className="nav-links">

        <NavLink to="/" end>Home</NavLink>

        <NavLink to="/products">Products</NavLink>

        <NavLink to="/categories">Categories</NavLink>

        <NavLink to="/services">Services</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/contact">Contact</NavLink>

        <NavLink to="/cart">Cart ({cart.length})</NavLink>

      </div>

    </nav>
  );
}