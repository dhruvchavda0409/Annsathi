import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Intro from "./components/Intro";
import TopStrip from "./components/TopStrip";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import Modules from "./pages/Modules";
import About from "./pages/About";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import HowItWorks from "./pages/HowItWorks";
import FeaturesPage from "./pages/FeaturesPage";
import RolesPage from "./pages/RolesPage";

import CustomerModule from "./pages/modules/CustomerModule";
import ManagerModule from "./pages/modules/ManagerModule";
import ChefModule from "./pages/modules/ChefModule";
import AdminModule from "./pages/modules/AdminModule";
import WaiterModule from "./pages/modules/WaiterModule";

import { Privacy, Terms } from "./pages/Legal";

import "./App.css";

/* ---- TEMPORARY DEBUG: kaam hone ke baad ye block hata do ---- */
const check = {
  Intro, TopStrip, Header, Footer, ScrollToTop, PageTransition,
  Home, Modules, About, Faqs, Contact, Gallery, HowItWorks,
  FeaturesPage, RolesPage,
  CustomerModule, ManagerModule, ChefModule, AdminModule, WaiterModule,
  Privacy, Terms,
};
const broken = Object.entries(check)
  .filter(([, comp]) => typeof comp !== "function")
  .map(([name]) => name);
/* ------------------------------------------------------------ */

function App() {
  if (broken.length > 0) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h1 style={{ color: "#e11d48" }}>Kharab files mili</h1>
        <p>Inki file banao ya aakhri line <b>export default</b> check karo:</p>
        <ul style={{ marginTop: 12, lineHeight: 2 }}>
          {broken.map((name) => (
            <li key={name}><b>{name}</b></li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Intro />
      <ScrollToTop />

      <div className="App">
        <TopStrip />
        <Header />

        <main>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/modules" element={<Modules />} />
              <Route path="/about" element={<About />} />
              <Route path="/faqs" element={<Faqs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/roles" element={<RolesPage />} />

              <Route path="/modules/customer" element={<CustomerModule />} />
              <Route path="/modules/manager" element={<ManagerModule />} />
              <Route path="/modules/chef" element={<ChefModule />} />
              <Route path="/modules/admin" element={<AdminModule />} />
              <Route path="/modules/waiter" element={<WaiterModule />} />

              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;