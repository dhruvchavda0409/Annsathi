import React from "react";
import RolePage from "../../components/RolePage";
import waiterData from "../../data/waiter";
import "../../styles/pages/WaiterModule.css";

function WaiterModule() {
  return (
    <div className="waiter-module-page">
      <RolePage data={waiterData} />
    </div>
  );
}

export default WaiterModule;