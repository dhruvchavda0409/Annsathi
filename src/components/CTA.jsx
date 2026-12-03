
import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-content">

          <div>
            <span className="cta-tag">
              READY TO GET STARTED?
            </span>

            <h2>
              Make Your Restaurant
              <br />
              <span>Smarter with Annasathi.</span>
            </h2>

            <p>
              Manage orders, customers, staff and restaurant
              operations from one powerful platform.
            </p>
          </div>

          <Link to="/modules" className="btn cta-button">
            Explore All Modules <span>→</span>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default CTA;
