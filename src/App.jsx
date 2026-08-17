import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import Categories from "./Pages/Categories";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

     <Route path="/" element={<Home />} />

    <Route path="/products" element={<Products />} />

    <Route path="/categories" element={<Categories />} />

    <Route path="/about" element={<About />} />

    <Route path="/services" element={<Services />} />

    <Route path="/contact" element={<Contact />} />

    <Route path="/cart" element={<Cart />} />

    <Route path="/checkout" element={<Checkout />} />

    <Route path="/products/:id" element={<ProductDetails />} />

    <Route path="*" element={<NotFound />} />
      </Routes>

    </BrowserRouter>
  );
}