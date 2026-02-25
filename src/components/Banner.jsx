import React, { useState, useEffect } from "react";
import banner1 from "../images/banner1.jpg";
import banner2 from "../images/banner2.jpg";
import "../styles/banner.css";

function Banner() {
  const images = [banner1, banner2];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === 1 ? 0 : 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner">
      <div
        className="slider"
        style={{ transform: `translateX(-${index * 50}%)` }}
      >
        {images.map((img, i) => (
          <img src={img} alt="banner" key={i} />
        ))}
      </div>

      <div className="dots">
        <span
          className={index === 0 ? "dot active" : "dot"}
          onClick={() => setIndex(0)}
        ></span>
        <span
          className={index === 1 ? "dot active" : "dot"}
          onClick={() => setIndex(1)}
        ></span>
      </div>
    </div>
  );
}

export default Banner;