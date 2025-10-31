import React, { useState, useEffect } from "react";
import "../Css/Hero.css"; // We'll move your CSS here

// Import images
import imgNature from "../assets/rosa.jpg";
import imgSnow from "../assets/unsplash.jpg";
import imgMountains from "../assets/jamie.jpg";

const HeroPage = () => {
  const slides = [
    { img: imgNature, caption: "Caption Text" },
    { img: imgSnow, caption: "Caption Two" },
    { img: imgMountains, caption: "Caption Three" },
  ];

  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000); // Change slide every 4 seconds
    return () => clearTimeout(timer);
  }, [slideIndex, slides.length]);

  return (
    <div>
      <div className="slideshow-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`mySlides fade`}
            style={{ display: index === slideIndex ? "block" : "none" }}
          >
            <img src={slide.img} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>

      <br />
    </div>
  );
};

export default HeroPage;
