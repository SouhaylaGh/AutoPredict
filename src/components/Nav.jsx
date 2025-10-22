import React from "react";
import "../styles/Nav.css";
import { FaCar } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar2">
      <div className="navbar2-logo">
        <FaCar size={25} color="black" className="navbar2-icon" />
        <span className="navbar2-title">AutoPredict</span>
      </div>
      <ul className="navbar2-links">
        <li><a href="#">Accueil</a></li>
        <li><a href="#">Prédiction</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
