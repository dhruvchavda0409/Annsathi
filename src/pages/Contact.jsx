import React, { useState } from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import "../styles/pages/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    restaurant: "",
    restaurantType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // Backend/API integration abhi pending hai.
  };

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <span className="contact-tag">GET IN TOUCH</span>
          <h1>See AnnSathi Live in Action</h1>
          <p>
            Schedule a personalized 15-minute live demo.
            Our team will walk you through the system for your restaurant.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">

          {/* Contact Information */}
          <div className="contact-info">
            <span className="contact-tag">CONTACT INFORMATION</span>

            <h2>Let's Talk About Your Restaurant</h2>

            <p className="contact-description">
              Have questions about AnnSathi?
              Contact our team and discover how we can simplify
              your restaurant operations.
            </p>

            <div className="contact-detail">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone & Support</h3>
                <p>+91 98765 43210</p>
                <small>Mon–Sat, 9 AM–9 PM IST</small>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email Inquiries</h3>
                <p>contact@annsathi.com</p>
                <small>sales@annsathi.com</small>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">💬</div>
              <div>
                <h3>WhatsApp Support</h3>
                <p>Chat with our expert</p>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                >
                  Start WhatsApp Chat →
                </a>
              </div>
            </div>

            <div className="contact-promise">
              <h3>Our Promise to You</h3>
              <p>🔒 No credit card required to explore</p>
              <p>⚡ No software installation required</p>
              <p>🤝 Support during menu and outlet setup</p>
            </div>
          </div>

          {/* Demo Request Form */}
          <div className="contact-form-box">
            <h2>Request a Free Demo</h2>
            <p>Fill out the form and tell us about your restaurant.</p>

            {submitted ? (
              <div className="form-success">
                <h3>Thank You!</h3>
                <p>
                  Your form details have been captured on this page.
                  Connect a backend service to receive actual submissions.
                </p>
                <button onClick={() => setSubmitted(false)}>
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Restaurant Name *</label>
                    <input
                      type="text"
                      name="restaurant"
                      placeholder="Restaurant name"
                      value={formData.restaurant}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Restaurant Type *</label>
                  <select
                    name="restaurantType"
                    value={formData.restaurantType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Restaurant Type</option>
                    <option value="Cafe">Cafe</option>
                    <option value="QSR">Quick Service Restaurant</option>
                    <option value="Casual Dining">Casual Dining</option>
                    <option value="Fine Dining">Fine Dining</option>
                    <option value="Cloud Kitchen">Cloud Kitchen</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your requirements..."
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="contact-submit">
                  Request Free Demo →
                </button>

              </form>
            )}
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
}

export default Contact;