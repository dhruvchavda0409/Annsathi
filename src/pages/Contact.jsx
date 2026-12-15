import React, { useState } from "react";
import "../styles/pages/Contact.css";

/* Section labels: LIVE ORDER JOURNEY jevu look (orange, bold, glow). Hover ma kai nahi thay.
   Inline style che etle bija CSS thi override nahi thay. */
const labelStyle = {
  display: "inline-block",
  position: "relative",
  top: "-14px", // vadhare upar joiye to value motti karo (jem ke -24px)
  marginBottom: "6px",
  padding: "10px 24px",
  borderRadius: "999px",
  fontSize: "17px",
  fontWeight: 800,
  letterSpacing: "0.6px",
  background: "#fff1e6",
  color: "#ea580c",
  border: "1.5px solid #f97316",
  boxShadow: "0 4px 14px rgba(249, 115, 22, 0.28)",
  cursor: "default",
};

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

  if (v.name.trim().length < 2)
    errors.name = "Enter your full name.";

  if (!/^\S+@\S+\.\S+$/.test(v.email))
    errors.email = "Enter a valid email.";

  if (!/^[0-9]{10}$/.test(v.phone))
    errors.phone = "Enter a 10-digit phone number.";

  if (v.restaurant.trim().length < 2)
    errors.restaurant = "Enter restaurant name.";

  if (!v.type)
    errors.type = "Select restaurant type.";

  return errors;
}

function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const cleaned =
      name === "phone" ? value.replace(/\D/g, "") : value;

    setValues({ ...values, [name]: cleaned });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setStatus("idle");
    setStatusMessage("");

    try {
      // Save form details in PHP + MySQL
      const response = await fetch(
        "http://localhost/annsathi/backend/save_demo.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to save your details."
        );
      }

      // Prepare WhatsApp message after database save
      const message =
        `*New Demo Request - AnnSathi*\n\n` +
        `*Name:* ${values.name}\n` +
        `*Email:* ${values.email}\n` +
        `*Phone:* ${values.phone}\n` +
        `*Restaurant:* ${values.restaurant}\n` +
        `*Type:* ${values.type}\n` +
        `*Message:* ${values.message || "-"}`;

      const phoneDigits = MANAGER_WHATSAPP.replace(/\D/g, "");

      const whatsappURL =
        `https://api.whatsapp.com/send?phone=${phoneDigits}&text=${encodeURIComponent(message)}`;

      setStatus("success");
      setStatusMessage(
        "Your details have been saved successfully!"
      );

      setValues(initialValues);

      // Open WhatsApp
      window.open(whatsappURL, "_blank");

    } catch (error) {
      console.error("Form submission error:", error);

      setStatus("error");
      setStatusMessage(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const field = (name) =>
    errors[name]
      ? "contact-input invalid"
      : "contact-input";

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <span className="section-label" style={labelStyle}>
          GET IN TOUCH
        </span>

        <h1>
          See <span>AnnSathi</span> Live in Action
        </h1>

        <p>
          Schedule a personalized 15-minute live demo.
          Our team will walk you through the system
          for your restaurant.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-layout">

          {/* LEFT */}
          <div className="contact-left">

            <span className="section-label" style={labelStyle}>
              CONTACT INFORMATION
            </span>

            <h2>Let's Talk About Your Restaurant</h2>

            <p className="contact-intro">
              Have questions about AnnSathi? Contact our
              team and discover how we can simplify your
              restaurant operations.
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
                  {statusMessage} Your WhatsApp message
                  is ready. Please tap Send to contact our team.
                </p>

                <button
                  type="button"
                  className="contact-submit"
                  onClick={() => {
                    setStatus("idle");
                    setStatusMessage("");
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>

                <div className="contact-row">

                  <div className="contact-field">
                    <label htmlFor="name">
                      FULL NAME *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={values.name}
                      onChange={handleChange}
                      className={field("name")}
                    />

                    {errors.name && (
                      <span className="contact-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="email">
                      EMAIL ADDRESS *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      value={values.email}
                      onChange={handleChange}
                      className={field("email")}
                    />

                    {errors.email && (
                      <span className="contact-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                </div>

                <div className="contact-row">

                  <div className="contact-field">
                    <label htmlFor="phone">
                      PHONE NUMBER *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength="10"
                      placeholder="Enter phone number"
                      value={values.phone}
                      onChange={handleChange}
                      className={field("phone")}
                    />

                    {errors.phone && (
                      <span className="contact-error">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="restaurant">
                      RESTAURANT NAME *
                    </label>

                    <input
                      id="restaurant"
                      name="restaurant"
                      type="text"
                      autoComplete="organization"
                      placeholder="Restaurant name"
                      value={values.restaurant}
                      onChange={handleChange}
                      className={field("restaurant")}
                    />

                    {errors.restaurant && (
                      <span className="contact-error">
                        {errors.restaurant}
                      </span>
                    )}
                  </div>

                </div>

                <div className="contact-field">
                  <label htmlFor="type">
                    RESTAURANT TYPE *
                  </label>

                  <select
                    id="type"
                    name="type"
                    autoComplete="off"
                    value={values.type}
                    onChange={handleChange}
                    className={field("type")}
                  >
                    <option value="">
                      Select Restaurant Type
                    </option>

                    {restaurantTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>

                  {errors.type && (
                    <span className="contact-error">
                      {errors.type}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="message">
                    MESSAGE
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    autoComplete="off"
                    placeholder="Tell us about your requirements..."
                    value={values.message}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={loading}
                >
                  {loading
                    ? "Submitting..."
                    : "Request Free Demo →"}
                </button>

                {status === "error" && (
                  <p className="contact-fail">
                    ❌ {statusMessage}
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
