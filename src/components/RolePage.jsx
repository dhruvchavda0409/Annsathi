
import React from "react";
import { Link } from "react-router-dom";

function RolePage({ data }) {
  return (
    <main className="role-page">

      <section className="role-hero">
        <div className="container role-hero-grid">

          <div>
            <span className="section-label">
              {data.label}
            </span>

            <h1>
              {data.title}
              <span className="text-orange">
                {" "}{data.highlight}
              </span>
            </h1>

            <p>{data.description}</p>

            <Link to="/modules" className="btn btn-primary">
              Explore Other Modules →
            </Link>
          </div>

          <div className="role-visual">
            <div className="role-visual-icon">
              {data.icon}
            </div>
            <h3>{data.visualTitle}</h3>
            <p>{data.visualDescription}</p>
          </div>

        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">KEY FEATURES</span>
            <h2>Everything You Need</h2>
            <p>{data.featureDescription}</p>
          </div>

          <div className="role-feature-grid">
            {data.features.map((feature, index) => (
              <div className="role-feature-card" key={index}>
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="role-benefits">
        <div className="container">
          <h2>Why Choose Annasathi?</h2>
          <p>
            A smarter, faster and more organized way to
            manage restaurant operations.
          </p>

          <Link to="/modules" className="btn btn-primary">
            View All Modules →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default RolePage;