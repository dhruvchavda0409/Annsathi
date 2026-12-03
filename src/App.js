
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Modules from "./pages/Modules";
import About from "./pages/About";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import HowItWorks from "./pages/HowItWorks";

import CustomerModule from "./pages/modules/CustomerModule";
import ManagerModule from "./pages/modules/ManagerModule";
import ChefModule from "./pages/modules/ChefModule";
import AdminModule from "./pages/modules/AdminModule";
import WaiterModule from "./pages/modules/WaiterModule";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/about" element={<About />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/how-it-works" element={<HowItWorks />} />

            <Route
              path="/modules/customer"
              element={<CustomerModule />}
            />
            <Route
              path="/modules/manager"
              element={<ManagerModule />}
            />
            <Route
              path="/modules/chef"
              element={<ChefModule />}
            />
            <Route
              path="/modules/admin"
              element={<AdminModule />}
            />
            <Route
              path="/modules/waiter"
              element={<WaiterModule />}
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
