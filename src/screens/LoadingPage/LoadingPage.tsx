import React from "react";
import { Clapperboard, Film, Popcorn } from "lucide-react";
import "./LoadingPage.module.css";

const LoadingPage = () => {
  return (
    <div className="loading-container">
      <div className="loading-icons">
        <Clapperboard size={70} color="#ffffff" />
        <Popcorn size={128} color="#ffffff" />
        <Film size={70} color="#ffffff" />
      </div>
      <p className="loading-text">Loading...</p>
    </div>
  );
};

export default LoadingPage;
