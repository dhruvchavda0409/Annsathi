import { Link } from "react-router-dom";
import "./RolePage.css";

export default function RolePage({ data }) {
  return (
    <section className="role-page">
      <div className="role-hero">
        <span className="role-badge">{data.badge}</span>
        <h1>{data.title}</h1>
        <p>{data.description}</p>
      </div>

      <h2 className="role-heading">{data.heading}</h2>

      <div className="role-grid">
        {data.features.map((f) => (
          <div className="role-card" key={f.title}>
            <span className="role-card-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
          </div>
        ))}
      </div>

      <Link to="/modules" className="role-back">
        ← Back to Modules
      </Link>
    </section>
  );
}