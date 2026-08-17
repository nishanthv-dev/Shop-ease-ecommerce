import React, { useState } from "react";

export default function Contact() {

  const [message, setMessage] = useState("");


  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setMessage("");

  };


  return (
    <div className="contact-page">

      <div className="contact-content">

        <div className="contact-left">

          <p className="contact-label">
            GET IN TOUCH
          </p>

          <h1>Contact Us</h1>

          <p className="contact-text">
            Have a question or need help?
            Feel free to contact us.
          </p>


          <div className="contact-info-card">

            <div className="contact-icon">
              ✉️
            </div>

            <div>
              <h3>Email</h3>
              <p>support@shopease.com</p>
            </div>

          </div>


          <div className="contact-info-card">

            <div className="contact-icon">
              📞
            </div>

            <div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>

          </div>


          <div className="contact-info-card">

            <div className="contact-icon">
              📍
            </div>

            <div>
              <h3>Location</h3>
              <p>Mysuru, Karnataka, India</p>
            </div>

          </div>

        </div>


        <div className="contact-right">

          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="contact-field">

              <label>Your Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                required
              />

            </div>


            <div className="contact-field">

              <label>Your Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                required
              />

            </div>


            <div className="contact-field">

              <label>Your Message</label>

              <textarea
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />

            </div>


            <button
              type="submit"
              className="contact-button"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}