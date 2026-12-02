
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Modules from "./pages/Modules";
import CustomerModule from "./pages/modules/CustomerModule";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/modules" element={<Modules />} />

        <Route
          path="/modules/customer"
          element={<CustomerModule />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;