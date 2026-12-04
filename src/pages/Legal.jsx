import React from "react";
import "./Legal.css";

function LegalPage({ title, updated, sections }) {
  return (
    <>
      <section className="page-hero">
        <h1>{title}</h1>
        <p>Last updated: {updated}</p>
      </section>

      <section className="page-section">
        <div className="page-container legal-body">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { heading: "What we collect", text: "When you request a demo, we collect your name, email, phone number and restaurant details so our team can contact you." },
        { heading: "How we use it", text: "We use this information only to respond to your request and improve AnnSathi. We do not sell your data." },
        { heading: "Data security", text: "We take reasonable steps to keep your information safe and limit access to the team members who need it." },
        { heading: "Contact", text: "For any privacy question, write to us using the details on the Contact page." },
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      sections={[
        { heading: "Use of this website", text: "This website gives information about AnnSathi. Please use it lawfully and do not misuse its forms or content." },
        { heading: "Demo requests", text: "Submitting a demo request does not create a paid agreement. Pricing and plans are shared by our team separately." },
        { heading: "Changes", text: "We may update these terms from time to time. The latest version is always on this page." },
      ]}
    />
  );
}