"use client";
import React, { useEffect, useState } from "react";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="preloader" className={hidden ? "hidden" : ""}>
      <div className="loader">
        <span className="loader-text">FORGE</span>
        <div className="loader-bar"><div className="loader-fill"></div></div>
      </div>
    </div>
  );
}