"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaSearch, FaHome, FaStore, FaShoppingCart, FaUser, FaHeart, FaBars } from "react-icons/fa";

function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Load cart data from localStorage
    const loadCartCount = () => {
      try {
        const cartData = localStorage.getItem("cart");
        if (cartData) {
          const cart = JSON.parse(cartData);
          setCartCount(cart.length);
        }
      } catch (err) {
        console.error("Error loading cart count:", err);
      }
    };

    // Initial load
    loadCartCount();

    // Set up event listener for storage changes
    const handleStorageChange = () => loadCartCount();
    window.addEventListener("storage", handleStorageChange);

    // Also check cart count every second to handle cart updates in the current tab
    const interval = setInterval(loadCartCount, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-1.5 text-sm font-medium">
        🔥 Free shipping on orders over $50! Limited time offer
      </div>
      
      {/* Main header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          {/* Mobile menu button - only visible on small screens */}
          <div className="flex lg:hidden items-center justify-between py-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="Toggle menu"
            >
              <FaBars size={20} />
            </button>
            
            <Link href="/">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MyStore
              </h1>
            </Link>
            
            <Link href="/cart" className="relative">
              <FaShoppingCart className="text-gray-700 hover:text-blue-600 transition-colors" size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
          
          {/* Desktop view */}
          <div className="hidden lg:flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                MS
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MyStore
              </h1>
            </Link>
            
            {/* Search bar */}
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3 border border-transparent focus-within:border-blue-300 focus-within:bg-white transition-all duration-300 shadow-sm">
              <input
                type="text"
                placeholder="Search for products..."
                className="bg-transparent outline-none text-sm flex-grow"
              />
              <FaSearch className="text-gray-500 ml-2" />
            </div>
            
            {/* Navigation */}
            <Navbar />
            
            {/* Action buttons */}
            <div className="flex items-center space-x-4">
              <Link href="/wishlist" className="text-gray-700 hover:text-blue-600 transition-colors">
                <FaHeart size={20} />
              </Link>
              <Link href="/account" className="text-gray-700 hover:text-blue-600 transition-colors">
                <FaUser size={20} />
              </Link>
              <Link href="/cart" className="relative">
                <FaShoppingCart className="text-gray-700 hover:text-blue-600 transition-colors" size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
        
        {/* Mobile navigation - conditionally rendered */}
        <div className={`lg:hidden ${mobileMenuOpen ? 'block' : 'hidden'} px-4 py-2 border-t border-gray-100`}>
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mb-3">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none text-sm flex-grow"
            />
            <FaSearch className="text-gray-500 ml-2" />
          </div>
          
          <nav className="space-y-2">
            <Link href="/" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 w-full">
              <FaHome className="text-blue-600" /> <span>Home</span>
            </Link>
            <Link href="/store" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 w-full">
              <FaStore className="text-blue-600" /> <span>Store</span>
            </Link>
            <Link href="/wishlist" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 w-full">
              <FaHeart className="text-blue-600" /> <span>Wishlist</span>
            </Link>
            <Link href="/account" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 w-full">
              <FaUser className="text-blue-600" /> <span>Account</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

const Navbar = () => {
  return (
    <nav className="flex space-x-6">
      <Link 
        href="/" 
        className="relative group py-2"
      >
        <span className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors duration-300">Home</span>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
      </Link>
      <Link 
        href="/store" 
        className="relative group py-2"
      >
        <span className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors duration-300">Store</span>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
      </Link>
      <Link 
        href="/categories" 
        className="relative group py-2"
      >
        <span className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors duration-300">Categories</span>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
      </Link>
      <Link 
        href="/deals" 
        className="relative group py-2"
      >
        <span className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors duration-300">Deals</span>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
      </Link>
    </nav>
  );
};

export default Header;
