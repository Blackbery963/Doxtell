
import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function BrandLogo({ className = "" }) {
  return (
    <Link
      to="/"
      // 1. We apply the colors 1nd hover opacity to the PARENT wrapper.
      // Now, both the SVG and Text will fade together perfectly on hover.
      className={`group flex items-center justify-center gap-1 text-zinc-900 transition-opacity duration-300 hover:opacity-75 dark:text-white ${className}`}
      aria-label="Doxtell"
    >
      {/* 2. Logo sizing is defined here, color inherits automatically */}
      <Logo className="h-8 w-8 shrink-0" />
      
      {/* 3. Text only handles typography. Color/opacity is handled by the Link wrapper */}
      <h1 className="font-Eagle text-lg font-bold tracking-wider">
        Doxtell
      </h1>
    </Link>
  );
}