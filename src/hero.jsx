import React from "react";
import dimage from "./assets/dimage.png";

import "./App.css";

function Hero() {
  return (
    <div className="hero-image"
        style={{
          /*backgroundImage: `url(${finalmain})`,*/
        }}>
      {/* Navbar */}
      <nav className="navbar">
        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
      </nav>
      <div className="hero-text">
          <h1>NeuroVision</h1>
          
        </div>
      <div className="centre"  style={{ backgroundImage: `url(${dimage})` }}>

      </div>

     
      
      
    </div>
  );
}

export default Hero;
