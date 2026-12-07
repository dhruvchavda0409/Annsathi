import React from "react";
import ModulePage from "../../components/ModulePage";

const actions = [
  { icon: "🏢", title: "Branch management", text: "Add and manage every outlet from a single login." },
  { icon: "👤", title: "User accounts", text: "Create, edit or remove accounts for managers, chefs and waiters." },
  { icon: "🔐", title: "Roles & permissions", text: "Decide exactly what each role can see and do." },
  { icon: "🍽️", title: "Menu & prices", text: "Add dishes, set prices, create categories and mark items available." },
  { icon: "📱", title: "Tables & QR codes", text: "Set up tables and generate a QR code for each one." },
  { icon: "⚙️", title: "Tax & payment settings", text: "Set GST, bill format and payment options for the restaurant." },
  { icon: "📈", title: "Reports & analytics", text: "Compare branches with reports on revenue, dishes and peak hours." },
  { icon: "🛠️", title: "System settings", text: "Control restaurant details and overall system preferences." },
];

const journey = [
  { title: "Set up", text: "Add restaurant details and settings." },
  { title: "Add branches", text: "Create each outlet in the system." },
  { title: "Add staff", text: "Create accounts and assign roles." },
  { title: "Build the menu", text: "Add dishes, categories and prices." },
  { title: "Create QR codes", text: "Generate a QR for every table." },
  { title: "Monitor", text: "Track performance and improve." },
];

const benefits = [
  "One login to control every branch",
  "The right access for the right person",
  "Menu and price changes reach all outlets at once",
  "Clear reports to compare and grow",
];

const screen = (
  <>
    <div className="cm-screen-head">
      <b>Admin Console</b>
      <small>3 branches • 24 staff</small>
    </div>

    <div className="cm-item">
      <span>📍 Ahmedabad (Main)</span>
      <span className="mk-pill green">Active</span>
    </div>
    <div className="cm-item">
      <span>📍 Surat Branch</span>
      <span className="mk-pill green">Active</span>
    </div>
    <div className="cm-item">
      <span>📍 Rajkot Branch</span>
      <span className="mk-pill amber">Setting up</span>
    </div>

    <div className="mk-stats" style={{ marginTop: 12 }}>
      <div className="mk-stat"><small>Staff accounts</small><b>24</b></div>
      <div className="mk-stat"><small>Menu items</small><b>86</b></div>
    </div>

    <div className="cm-btns">
      <span className="cm-btn">Roles</span>
      <span className="cm-btn cm-btn-primary">+ Add Branch</span>
    </div>
  </>
);

function AdminModule() {
  return (
    <ModulePage
      label="ADMIN MODULE"
      title={<>What an <span>admin</span> can do</>}
      intro="Control every branch, user and setting of the restaurant from one place."
      actionsTitle="Everything an admin can do"
      actionsSub="The control center of AnnSathi."
      actions={actions}
      screen={screen}
      journeyTitle="Setting up with the admin"
      journeySub="From the first setup to everyday monitoring."
      journey={journey}
      whyTitle="Stay in control as you grow"
      benefits={benefits}
      ctaTitle="See the admin console live"
      ctaText="Book a free 15-minute demo and explore branches, roles and reports."
      backText="See how the admin works together with the manager, chef, waiter and customer."
    />
  );
}

export default AdminModule;