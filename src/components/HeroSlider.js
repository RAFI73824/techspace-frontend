import React, { useState, useEffect } from "react";
import "./HeroSlider.css";

const slides = [
   
        {
          title: "Future-Ready Education for All",
          subtitle: "From Classroom Learning to Real-World Careers",
          description: "Join TechSpace Academy and build the future you want."
        },
        {
          title: "Free Learning for School Students",
          subtitle: "Strong Academics, Programming Skills and Career Awareness",
          description: "Join TechSpace Academy and build the future you want."
        },
        {
          title: "Download Free Notes and Tutorials",
          subtitle: "AI Roadmaps, Full Stack Development and Placement Preparation",
          description: "Join TechSpace Academy and build the future you want."
        },
        {
          title: "Start Your Learning Journey Today",
          subtitle: "Structured Learning from Basics to Advanced Concepts",
          description: "Join TechSpace Academy and build the future you want."
        },
        {
          title: "Prepare for NEET, IIT-JEE and Competitive Exams",
          subtitle: "Clear Concepts, Smart Preparation and Best Results",
          description: "Join TechSpace Academy and build the future you want."
        },
        {
          title: "Become a Software Engineer | AI Expert",
          subtitle: "Master Programming, Full Stack Development and Artificial Intelligence",
          description: "Join TechSpace Academy and build the future you want."
        }
  
];

function HeroSlider() {

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (currentSlide - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="hero-slider">

      {/* Left Arrow */}
      <button className="arrow left" onClick={prevSlide}>
        ❮
      </button>

      <div className="hero-content">

        <div className="hero-left">

          <h1>{slides[currentSlide].title}</h1>

          <h2>{slides[currentSlide].subtitle}</h2>

          <p>{slides[currentSlide].description}</p>

          <button
  className="hero-btn"
  onClick={() => {
    const section = document.getElementById("categories");
    section.scrollIntoView({ behavior: "smooth" });
  }}
>
  Explore Courses
</button>

        </div>

        <div className="hero-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="education"
          />
        </div>

      </div>

      {/* Right Arrow */}
      <button className="arrow right" onClick={nextSlide}>
        ❯
      </button>

      {/* Dots */}
      <div className="slider-dots">

        {slides.map((_, index) => (
          <span
            key={index}
            className={
              index === currentSlide
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}

      </div>
      

    </div>
  );
}

export default HeroSlider;