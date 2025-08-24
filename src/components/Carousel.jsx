import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // arrow icons
import "../index.css"; // Make sure we have access to any custom styles

const carouselImages = [
  {
    id: 1,
    image: "images/slide1.png",
    title: "New Summer Collection",
    subtitle: "Discover elegant pieces for the season",
  },
  {
    id: 2,
    image: "images/slide2.png",
    title: "Luxury Accessories",
    subtitle: "Complete your look with premium accessories",
  },
  {
    id: 3,
    image: "images/slide3.png",
    title: "Limited Edition",
    subtitle: "Exclusive designs you won't find anywhere else",
  },
];

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Handlers for arrows
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  return (
    <div className="relative h-96 lg:h-[500px] overflow-hidden">
      {carouselImages.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            index === currentSlide
              ? "translate-x-0"
              : index < currentSlide
              ? "-translate-x-full"
              : "translate-x-full"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 text-shadow">
              <h2 className="text-3xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-lg lg:text-xl drop-shadow-lg">{slide.subtitle}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black bg-opacity-60 p-2 rounded-full text-white hover:bg-opacity-80 shadow-lg"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black bg-opacity-60 p-2 rounded-full text-white hover:bg-opacity-80 shadow-lg"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full shadow-md ${
              index === currentSlide ? "bg-white" : "bg-white bg-opacity-60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
