import React from "react";
import "./fea.css";
import {
    FaLanguage,
    FaMapMarkedAlt,
    FaMicrophoneAlt,
    FaCamera,
    FaHeartbeat,
    FaHandPaper
} from "react-icons/fa";
import feimage2 from "./assets/feimage2.jpg";

function Features() {
    return (
        <div className="feat-section">
            <h2 className="feat-heading">Features</h2>
            <div className="feat-content">

                <div className="feat-image2">
                    <img src={feimage2} alt="Smart Glasses" />
                </div>

                {/* Left side features (icons right side) */}
                <div className="feat-text left-list">
                    <ul>
                        <li>Real-time Translation <FaLanguage className="icon right" /></li>
                        <li>AR Navigation <FaMapMarkedAlt className="icon right" /></li>
                        <li>Voice Assistant <FaMicrophoneAlt className="icon right" /></li>
                    </ul>
                </div>

                {/* Center image */}
                <div className="feat-image">
                    <img src={feimage2} alt="Smart Glasses" />
                </div>

                {/* Right side features (icons left side) */}
                <div className="feat-text right-list">
                    <ul>
                        <li><FaCamera className="icon left" /> High-Resolution Camera</li>
                        <li><FaHeartbeat className="icon left" /> Health Monitoring Sensors</li>
                        <li><FaHandPaper className="icon left" /> Gesture Control</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Features;
