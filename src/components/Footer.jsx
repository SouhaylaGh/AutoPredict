import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        © 2025 AutoPredict. Tous droits réservés.
      </div>
      <div className="footer-right">
        <a href="#">Confidentialité</a>
        <a href="#">Conditions</a>
        <a href="#">Contact</a>
      </div>
    </footer>
  );
};

export default Footer;
