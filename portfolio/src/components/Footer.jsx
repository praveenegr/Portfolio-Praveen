import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-narrow footer-inner">
        <span>© {new Date().getFullYear()} Satheeskumar Praveen</span>
        <span className="footer-note"> Version 1.0.1 </span>
      </div>
    </footer>
  );
}
