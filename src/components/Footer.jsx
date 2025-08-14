import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeadphones, FaMobileAlt, FaLaptop, FaShoppingBag } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black text-white pt-20 pb-8 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-600 rounded-full opacity-20 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg mr-2">
                <FaShoppingBag className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                MyStore
              </h2>
            </div>
            <p className="text-gray-400 text-sm">
              Your one-stop destination for premium electronics and gadgets. We offer the latest technology at competitive prices.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                 className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-300">
                <FaFacebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" 
                 className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-300">
                <FaTwitter size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                 className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-300">
                <FaInstagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" 
                 className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors duration-300">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
          
          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <div className="h-1 w-5 bg-blue-500 mr-2"></div>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center">
                  <span className="h-1 w-3 bg-gray-700 mr-2 rounded-full transition-all duration-300 inline-block group-hover:w-5 group-hover:bg-blue-400"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center">
                  <span className="h-1 w-3 bg-gray-700 mr-2 rounded-full"></span>
                  Products
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center">
                  <span className="h-1 w-3 bg-gray-700 mr-2 rounded-full"></span>
                  Contact
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center">
                  <span className="h-1 w-3 bg-gray-700 mr-2 rounded-full"></span>
                  FAQ
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center">
                  <span className="h-1 w-3 bg-gray-700 mr-2 rounded-full"></span>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          
          {/* Product categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <div className="h-1 w-5 bg-purple-500 mr-2"></div>
              Categories
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300">
                <FaHeadphones className="mr-2 text-sm" /> Headphones
              </li>
              <li className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300">
                <FaMobileAlt className="mr-2 text-sm" /> Smartphones
              </li>
              <li className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300">
                <FaLaptop className="mr-2 text-sm" /> Computers
              </li>
              <li className="flex items-center text-gray-400 hover:text-purple-400 transition-colors duration-300">
                <FaShoppingBag className="mr-2 text-sm" /> Accessories
              </li>
            </ul>
          </div>
          
          {/* Contact info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <div className="h-1 w-5 bg-pink-500 mr-2"></div>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-pink-500 mt-1 mr-3" />
                <span className="text-gray-400">123 Tech Street, Digital City, 10110</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-blue-500 mr-3" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-purple-500 mr-3" />
                <span className="text-gray-400">support@mystore.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <div className="bg-gray-800 rounded-md p-3">
                <p className="text-gray-400 text-sm mb-2">Subscribe to our newsletter</p>
                <form className="flex">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="bg-gray-700 text-white px-3 py-2 rounded-l-md text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 rounded-r-md text-sm font-medium hover:opacity-90 transition-opacity">
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6"></div>
        
        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} MyStore. All rights reserved.</p>
          <div className="mt-3 md:mt-0">
            <a href="/terms" className="hover:text-blue-400 transition-colors duration-300">Terms</a>
            <span className="mx-3">|</span>
            <a href="/privacy" className="hover:text-blue-400 transition-colors duration-300">Privacy</a>
            <span className="mx-3">|</span>
            <a href="/cookies" className="hover:text-blue-400 transition-colors duration-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
  
}

export default Footer;
