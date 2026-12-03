import React from "react";
import RolePage from "../../components/RolePage";
import adminData from "../../data/admin";
import "../../styles/pages/AdminModule.css";

function AdminModule() {
  return (
    <div className="admin-module-page">
      <RolePage data={adminData} />
    </div>
  );
}

export default AdminModule;