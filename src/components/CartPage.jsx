"use client";

import React, { useEffect, useState } from "react";
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaArrowLeft, FaCreditCard, FaShippingFast } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";


export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [error, setError] = useState("");

  const loadCartFromLocalStorage = () => {
    try {
      const cartData = localStorage.getItem("cart");
      if (cartData) {
        setCart(JSON.parse(cartData));
      } else {
        setCart([]);
      }
    } catch (err) {
      setError("An error occurred while loading cart data");
      console.error("Error loading cart from local storage:", err);
    }
  };

  

  const saveCartToLocalStorage = (cartData) => {
    try {
      localStorage.setItem("cart", JSON.stringify(cartData));
    } catch (err) {
      console.error("Error saving cart to local storage:", err);
    }
  };

  useEffect(() => {
    loadCartFromLocalStorage();
  }, []);

  const deleteFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    saveCartToLocalStorage(updatedCart);
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
    );
    setCart(updatedCart);
    saveCartToLocalStorage(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);
    saveCartToLocalStorage(updatedCart);
  };

  const calculateTotal = () =>
    cart.reduce((total, { price, quantity = 1 }) => total + price * quantity, 0);

  const handlePayment = () => {
    alert("Proceeding to payment...");
 
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
            <FaShoppingBag className="mr-2 text-blue-600" /> Your Shopping Cart
          </h1>
          <Link href="/store" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
            <FaArrowLeft className="mr-2" /> Continue Shopping
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-sm">
            <div className="flex items-center">
              <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p>{error}</p>
            </div>
          </div>
        )}

        {cart.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-700">Cart Items ({cart.length})</h2>
                </div>
                
                <ul className="divide-y divide-gray-100">
                  {cart.map((item) => (
                    <li key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-6">
                        {/* Product image */}
                        <div className="relative h-20 w-20 min-w-[5rem] bg-gray-50 rounded-lg flex items-center justify-center p-2">
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={80}
                            height={80}
                            className="max-h-full w-auto object-contain"
                          />
                        </div>
                        
                        {/* Product info */}
                        <div className="flex-1">
                          <h3 className="text-base font-medium text-gray-800 line-clamp-1">{item.title}</h3>
                          
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-2 gap-3">
                            <div>
                              <span className="font-bold text-blue-600">₹{item.price}</span>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              {/* Quantity controls */}
                              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                <button
                                  onClick={() => decreaseQuantity(item.id)}
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <FaMinus size={12} />
                                </button>
                                <span className="w-8 text-center font-medium">{item.quantity || 1}</span>
                                <button
                                  onClick={() => increaseQuantity(item.id)}
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <FaPlus size={12} />
                                </button>
                              </div>
                              
                              {/* Delete button */}
                              <button
                                onClick={() => deleteFromCart(item.id)}
                                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                                aria-label="Remove item"
                              >
                                <FaTrash size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 sticky top-24">
                <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-700">Order Summary</h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">₹{calculateTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">₹{(calculateTotal() * 0.18).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <div className="flex justify-between">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-lg font-bold text-blue-600">₹{(calculateTotal() * 1.18).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Shipping info */}
                  <div className="mt-6 bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-700 mb-2">
                      <FaShippingFast />
                      <span className="font-medium">Free Shipping</span>
                    </div>
                    <p className="text-sm text-gray-600">Orders over ₹500 qualify for free shipping.</p>
                  </div>
                  
                  {/* Payment button */}
                  <button
                    onClick={handlePayment}
                    className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg flex items-center justify-center hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-blue-500/20"
                  >
                    <FaCreditCard className="mr-2" /> Proceed to Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-8 text-center max-w-lg mx-auto">
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto bg-blue-50 rounded-full flex items-center justify-center">
                <FaShoppingBag size={32} className="text-blue-500 opacity-80" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added any products to your cart yet.</p>
            <Link href="/store">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-blue-500/20">
                Start Shopping
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
