'use client'; 

import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function Slider() {
  const productSlides = [
    {
      id: 1,
      image: "https://www.ineedamobile.com/wp-content/uploads/2019/03/iphone-x-600x598.png",
      name: "iPhone X",
      price: "$699",
      description: "The revolutionary all-screen design"
    },
    {
      id: 2,
      image: "https://images-na.ssl-images-amazon.com/images/I/61s0lJypxYL._SL1500_.jpg",
      name: "Wireless Headphones",
      price: "$129",
      description: "Premium sound quality with noise cancellation"
    },
    {
      id: 3,
      image: "https://th.bing.com/th/id/OIP.bJXMxL96giLV7wq3IaUyCgHaHa?rs=1&pid=ImgDetMain",
      name: "Smart Watch",
      price: "$249",
      description: "Track your fitness and stay connected"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % productSlides.length);
    setTimeout(() => setIsAnimating(false), 700); // Match this with transition duration
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + productSlides.length) % productSlides.length);
    setTimeout(() => setIsAnimating(false), 700); // Match this with transition duration
  };
  
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000); // Increased time for better user experience
    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="w-full overflow-hidden relative">
      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2">
        {productSlides.map((_, index) => (
          <button
            key={`indicator-${index}`}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setCurrentIndex(index);
                setTimeout(() => setIsAnimating(false), 700);
              }
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? 'w-6 bg-white' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="relative h-96">
        <div
          className="flex transition-all duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {productSlides.map((slide, index) => (
            <div key={`slide-${index}`} className="min-w-full flex justify-center items-center p-4 relative">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 w-full h-full">
                <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                  <img
                    src={slide.image}
                    alt={slide.name}
                    className="w-full h-full object-contain filter drop-shadow-xl"
                  />
                </div>
                <div className="text-center md:text-left text-white">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{slide.name}</h3>
                  <div className="text-lg md:text-xl font-bold text-blue-400 mb-2">{slide.price}</div>
                  <p className="text-gray-300 text-sm md:text-base">{slide.description}</p>
                  <button className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        disabled={isAnimating}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-colors duration-300 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <FaChevronLeft size={16} />
      </button>
      <button
        onClick={nextSlide}
        disabled={isAnimating}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-colors duration-300 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <FaChevronRight size={16} />
      </button>
    </div>
  );
}

export default Slider;
