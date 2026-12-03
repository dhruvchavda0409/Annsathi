import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Faqs.css";

const faqs = [
  {
    q: "What is Annasathi?",
    a: "Annasathi is a smart restaurant management system that connects customers, waiters, chefs, managers and admins on one platform.",
  },
  {
    q: "Who can use Annasathi?",
    a: "Any restaurant, cafe or food outlet can use it. Each role (customer, waiter, chef, manager, admin) gets its own module.",
  },
  {
    q: "How do customers place an order?",
    a: "Customers browse the menu, add items to the cart, pay online and then track the order live until it is served.",
  },
  {
    q: "How does the chef receive orders?",
    a: "Orders go straight to the Kitchen Display in the Chef module, so no paper slips are needed.",
  },
  {
    q: "Can the manager see sales reports?",
    a: "Yes. The Manager module shows daily, weekly and monthly reports on sales, popular dishes and inventory.",
  },
  {
    q: "Can I manage multiple restaurant branches?",
    a: "Yes. The Admin module lets you manage branches, users and system settings from one place.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Every role has its own login and permissions, so people only see what they are allowed to see.",
  },
];

function Faqs() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <section className="page-hero">
        <h1>
          Frequently Asked <span>Questions</span>
        </h1>
        <p>Quick answers to the most common questions about Annasathi.</p>
      </section>

      <section className="page-section">
        <div className="page-container faq-wrapper">
          {faqs.map((item, i) => (
            <div
              className={`faq-item ${openIndex === i ? "open" : ""}`}
              key={item.q}
            >
              <button
                className="faq-question"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span>{item.q}</span>
                <span className="faq-icon">{openIndex === i ? "−" : "+"}</span>
              </button>

              {openIndex === i && <p className="faq-answer">{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="page-section faq-cta-section">
        <div className="page-container faq-cta">
          <h2>Still have a question?</h2>
          <p>Our team is happy to help you.</p>
          <Link to="/contact" className="app-btn">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

export default Faqs;