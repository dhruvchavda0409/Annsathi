import React, { useState } from "react";
import "../styles/pages/Contact.css";

// Manager's WhatsApp number: with country code, without + or spaces (India = 91)
const MANAGER_WHATSAPP = "918320912746";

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
  const [status, setStatus] = useState("idle"); // idle | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleaned = name === "phone" ? value.replace(/\D/g, "") : value;

    setValues({ ...values, [name]: cleaned });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 1) Save the lead in Netlify Forms (runs in the background, does not block WhatsApp)
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "demo", ...values }).toString(),
    }).catch(() => {
      /* ignore: the WhatsApp message still goes through */
    });

    // 2) Open WhatsApp with the message
    try {
      // The manager receives this message on WhatsApp
      const text =
        `*New Demo Request - AnnSathi*\n\n` +
        `*Name:* ${values.name}\n` +
        `*Email:* ${values.email}\n` +
        `*Phone:* ${values.phone}\n` +
        `*Restaurant:* ${values.restaurant}\n` +
        `*Type:* ${values.type}\n` +
        `*Message:* ${values.message || "-"}`;

      const phoneDigits = MANAGER_WHATSAPP.replace(/\D/g, "");
      const url = `https://api.whatsapp.com/send?phone=${phoneDigits}&text=${encodeURIComponent(text)}`;

      // WhatsApp opens in a new tab (do NOT use noopener here, it returns null)
      const win = window.open(url, "_blank");
      if (win) {
        win.opener = null;
      } else {
        // If the popup is blocked, open in the same tab
        window.location.href = url;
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
      {/* HERO (same style as Home / About) */}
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
                <p>+91 83209 12746</p>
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
                  href={`https://api.whatsapp.com/send?phone=${MANAGER_WHATSAPP}`}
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
                <p>
                  Your message is ready in WhatsApp. Please tap <b>Send</b> to
                  submit it, and our team will contact you shortly.
                </p>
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

                <button type="submit" className="contact-submit">
                  Request Free Demo →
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