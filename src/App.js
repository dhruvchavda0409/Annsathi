import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Modules from "./pages/Modules";
import Customer from "./pages/Customer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/modules" element={<Modules />} />

        <Route path="/modules/customer" element={<Customer />} />

        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404 - Page Not Found</h1>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;