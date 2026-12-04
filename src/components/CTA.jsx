import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-content">
        <div>
          <span className="cta-tag">GET STARTED</span>
          <h2>
            Ready to run your restaurant <span>smarter?</span>
          </h2>
          <p>Join Annasathi and manage everything from one platform.</p>
        </div>
        <Link to="/contact" className="btn cta-button">
          Contact Us →
        </Link>
      </div>
    </section>
  );
}

export default CTA;