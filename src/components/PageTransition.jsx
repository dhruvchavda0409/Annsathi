import React from "react";
import { useLocation } from "react-router-dom";

/* Har naye page par ye wrapper dobara bante hi animation chalta hai */
function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="page-transition" key={pathname}>
      {children}
    </div>
  );
}

export default PageTransition;