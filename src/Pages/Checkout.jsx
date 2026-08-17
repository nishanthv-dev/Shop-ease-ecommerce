import React, { useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {

  const navigate = useNavigate();

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const addressId = useId();

  const nameRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newErrors = {};

    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.phone.trim() === "") {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }

    if (formData.address.trim() === "") {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      alert("Order placed successfully!");

      navigate("/");

    }

  };

  return (
    <div className="page">

      <div className="checkout-card">

        <p className="small-title">
          CHECKOUT
        </p>
        <h1>Complete Your Order</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor={nameId}>
              Full Name
            </label>
            <input
              id={nameId}
              ref={nameRef}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            {errors.name && (
              <p className="form-error">
                {errors.name}
              </p>
            )}

          </div>

          <div className="form-group">

            <label htmlFor={emailId}>
              Email
            </label>

            <input
              id={emailId}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <p className="form-error">
                {errors.email}
              </p>
            )}

          </div>


          <div className="form-group">

            <label htmlFor={phoneId}>
              Phone Number
            </label>

            <input
              id={phoneId}
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10 digit phone number"
            />

            {errors.phone && (
              <p className="form-error">
                {errors.phone}
              </p>
            )}

          </div>
          <div className="form-group">

            <label htmlFor={addressId}>
              Address
            </label>

            <textarea
              id={addressId}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />

            {errors.address && (
              <p className="form-error">
                {errors.address}
              </p>
            )}

          </div>
        <button
        type="submit"className="place-order-button">Place Order</button>
        </form>
      </div>
    </div>
  );
} 
