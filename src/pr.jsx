import React, { useState } from "react";
import "./pr.css";
import fprice from "./assets/fprice.JPG";
import fprice22 from "./assets/fprice22.png";

function PriceSection() {
  const glassesData = [
    {
      name: "Arctic Vision Pro",
      description: "Experience crystal-clear augmented vision with precision optics.",
      price: "$499",
      image: fprice
    },
    {
      name: "Neon Wave Edge",
      description: "Bold style meets cutting-edge technology for the modern innovator.",
      price: "$599",
      image: fprice22
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const toggleGlass = () => {
    setCurrentIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const currentGlass = glassesData[currentIndex];

  return (
    <div className="price-section">
      <h2 className="price-heading">AI Smart Glasses</h2>
      <p className="price-subtext">
        Step into the future with AI Smart Glasses – where cutting-edge technology meets effortless style and enhanced vision.
      </p>
       <p className="price-subtext">
        Next-gen wearable tech blending fashion and functionality.
      </p>

      <h3 className="glass-name">{currentGlass.name}</h3>
      <h4 className="glass-des">{currentGlass.description}</h4>

      <div className="glass-image-container">
        <img src={currentGlass.image} alt={currentGlass.name} className="glass-img" />
        <span className="price-tag">{currentGlass.price}</span>
      </div>

      <button className="toggle-btn" onClick={toggleGlass}>
        View {currentIndex === 0 ? glassesData[1].name : glassesData[0].name}
      </button>
      <div className="footer">
        
      </div>
    </div>
  );
}

export default PriceSection;
