import React, { useState } from "react";
import "../styles/pages/Contact.css";

// Optional: Formspree URL yahan daalo (https://formspree.io), warna form sirf test mode mein chalega
const FORM_ENDPOINT = "";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  restaurant: "",
  type: "",
  message: "",
};

const restaurantTypes = [
  "Restaurant",
  "Cafe",
  "Cloud Kitchen",
  "Fast Food Outlet",
  "Bakery / Sweet Shop",
  "Food Court",
  "Other",
];

function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = "Enter a valid email.";
  if (!/^[0-9]{10}$/.test(v.phone)) errors.phone = "Enter a 10-digit phone number.";
  if (v.restaurant.trim().length < 2) errors.restaurant = "Enter restaurant name.";
  if (!v.type) errors.type = "Select restaurant type.";
  return errors;
}

function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleaned = name === "phone" ? value.replace(/\D/g, "") : value;

    setValues({ ...values, [name]: cleaned });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
        console.log("Demo request:", values);
      }

      setStatus("success");
      setValues(initialValues);
    } catch (err) {
      setStatus("error");
    }
  };

  const field = (name) => (errors[name] ? "contact-input invalid" : "contact-input");

  return (
    <>
      {/* HERO (Home / About jaisa) */}
      <section className="page-hero">
        <span className="section-label">GET IN TOUCH</span>
        <h1>
          See <span>AnnSathi</span> Live in Action
        </h1>
        <p>
          Schedule a personalized 15-minute live demo. Our team will walk you
          through the system for your restaurant.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-layout">
          {/* LEFT */}
          <div className="contact-left">
            <span className="contact-label">CONTACT INFORMATION</span>
            <h2>Let's Talk About Your Restaurant</h2>
            <p className="contact-intro">
              Have questions about AnnSathi? Contact our team and discover how
              we can simplify your restaurant operations.
            </p>

            <div className="contact-card">
              <span className="contact-card-icon">📞</span>
              <div>
                <h3>Phone & Support</h3>
                <p>+91 12345 67890</p>
                <small>Mon–Sat, 9 AM–9 PM IST</small>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon">✉️</span>
              <div>
                <h3>Email Inquiries</h3>
                <p>contact@annsathi.com</p>
                <small>sales@annsathi.com</small>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card-icon">💬</span>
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
              <ul>
                <li>🔒 No credit card required to explore</li>
                <li>⚡ No software installation required</li>
                <li>🤝 Support during menu and outlet setup</li>
              </ul>
            </div>
          </div>

          {/* RIGHT */}
          <div className="contact-form-card">
            <h2>Request a Free Demo</h2>
            <p className="contact-form-sub">
              Fill out the form and tell us about your restaurant.
            </p>

            {status === "success" ? (
              <div className="contact-success">
                <span>✅</span>
                <h3>Thank you!</h3>
                <p>We received your request. Our team will contact you soon.</p>
                <button
                  type="button"
                  className="contact-submit"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="contact-row">
                  <div className="contact-field">
                    <label htmlFor="name">FULL NAME *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={values.name}
                      onChange={handleChange}
                      className={field("name")}
                    />
                    {errors.name && <span className="contact-error">{errors.name}</span>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="email">EMAIL ADDRESS *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={values.email}
                      onChange={handleChange}
                      className={field("email")}
                    />
                    {errors.email && <span className="contact-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-field">
                    <label htmlFor="phone">PHONE NUMBER *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength="10"
                      placeholder="Enter phone number"
                      value={values.phone}
                      onChange={handleChange}
                      className={field("phone")}
                    />
                    {errors.phone && <span className="contact-error">{errors.phone}</span>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="restaurant">RESTAURANT NAME *</label>
                    <input
                      id="restaurant"
                      name="restaurant"
                      type="text"
                      placeholder="Restaurant name"
                      value={values.restaurant}
                      onChange={handleChange}
                      className={field("restaurant")}
                    />
                    {errors.restaurant && (
                      <span className="contact-error">{errors.restaurant}</span>
                    )}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="type">RESTAURANT TYPE *</label>
                  <select
                    id="type"
                    name="type"
                    value={values.type}
                    onChange={handleChange}
                    className={field("type")}
                  >
                    <option value="">Select Restaurant Type</option>
                    {restaurantTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.type && <span className="contact-error">{errors.type}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="message">MESSAGE</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us about your requirements..."
                    value={values.message}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Request Free Demo →"}
                </button>

                {status === "error" && (
                  <p className="contact-fail">
                    ❌ Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;