import React from "react";
import "./test.css";
import i1 from "./assets/i1.jpg"
import i2 from "./assets/i2.jpeg"
import i3 from "./assets/i3.jpeg"
import i4 from "./assets/i4.jpeg"

const testimonials = [
 
   {
    name: "Ali Khan",
    text: "These AI Smart Glasses changed my life! The AR navigation is amazing.",
    img: i1
  },
  
   {
    name: "Maaz ",
    text: "These AI Smart Glasses changed my life! The AR navigation is amazing.",
    img: i2
  },
  {
    name: "Salar Ali khan",
    text: "The real-time translation helped me on my trip to Japan. Incredible tech!",
    img: i3
  },
  {
    name: "Waqas Bashir",
    text: "Gesture controls are so smooth, I barely need to touch anything.",
    img: i4
  }
];

function Test() {
  return (
    <div className="testo">
      <h2 className="test-heading">What Our Customers Say</h2>
      <div className="circle-container">
        {testimonials.map((t, index) => (
          <div key={index} className="card">
            <img src={t.img} alt={t.name} className="card-img" />
            <div className="card-text">
              <p>{t.text}</p>
              <h4>- {t.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Test;
