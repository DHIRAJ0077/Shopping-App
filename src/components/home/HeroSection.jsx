import React from 'react';
import Slider from './Slider';
import { FaShoppingBag, FaArrowRight } from 'react-icons/fa';

function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 z-0" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay opacity-30 z-0" />
      
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-blue-400 opacity-10 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-500 opacity-10 blur-3xl"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0 space-y-6">
          <div className="inline-block animate-bounce bg-white bg-opacity-20 p-2 rounded-full mb-4">
            <FaShoppingBag className="text-white text-2xl" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="text-white">Shop the</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-500 mt-2">Future</span>
          </h1>
          
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-md">
            Discover cutting-edge tech, premium headphones, earphones, mobiles, tablets and more.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-bold text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Shop Now
                <FaArrowRight className="transition-transform group-hover:translate-x-2" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
            
            <button className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-all duration-300">
              View Deals
            </button>
          </div>
          
          <div className="pt-4">
            <p className="text-white/80 text-sm">🔥 <span className="font-semibold">Limited time offer</span> - Get 30% off on all products today!</p>
          </div>
        </div>
        
        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 rounded-3xl z-10"></div>
          <div className="p-4 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 shadow-2xl">
            <Slider />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
