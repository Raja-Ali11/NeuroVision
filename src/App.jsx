import React from "react";
import Hero from"./hero.jsx";
import Features from "./features.jsx";
import Test from "./test.jsx";
import PriceSection from "./pr.jsx";
import End from "./end.jsx";
import "./App.css";
import "./fea.css";
import "./test.css";
import "./pr.css"
import "./end.css"

function App(){
  return (
    <div>
    <Hero/>
    <Features/>
    <Test/>
    <PriceSection/>
    <End/>
    
    </div>



  
  );
}
export default App