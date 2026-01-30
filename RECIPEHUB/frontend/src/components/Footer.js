import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">
      <p>© {new Date().getFullYear()} RecipeHub. All rights reserved.</p>
    </footer>
  );
}
