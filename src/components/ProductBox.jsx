import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaShoppingCart } from "react-icons/fa";
import { toast } from "sonner"

const handleAddToCart = (product) => {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProductIndex = cart.findIndex((item) => item.id === product.id);

  if (existingProductIndex === -1) {

    cart.push({ ...product, quantity: 1 });
  } else {
    cart[existingProductIndex].quantity += 1;
  }
  localStorage.setItem("cart", JSON.stringify(cart));

  toast.success(`${product.title} added to cart!`);

  console.log("Product added to cart:", product.t);
};

export default function ProductBox({ product }) {
  // Generate random discount between 10-30%
  const discount = Math.floor(Math.random() * 21) + 10;
  
  return (
    <div
      key={product.id}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
    >
      {/* Discount badge */}
      <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg">
        {discount}% OFF
      </div>
      
      {/* Product image with hover effect */}
      <div className="relative overflow-hidden">
        <Link href={`/store/product-detail/${product.id}`} className="block">
          <div className="bg-gradient-to-b from-gray-50 to-gray-100 pt-6 px-6 flex items-center justify-center h-52">
            <Image
              width={200}
              height={200}
              src={product.image}
              alt={product.title}
              className="h-40 w-auto object-contain transform transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </Link>
        
        {/* Quick add button that appears on hover */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white transition-colors"
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart(product);
            }}
          >
            Quick Add <FaShoppingCart size={14} />
          </button>
        </div>
      </div>
      
      {/* Product details */}
      <div className="p-5">
        {/* Title with truncation */}
        <h2 className="text-gray-800 font-semibold text-base mb-1.5 line-clamp-1">
          {product.title}
        </h2>
        
        {/* Price with calculated discount */}
        <div className="flex items-baseline gap-2">
          <span className="text-blue-600 font-bold">
            ₹{(product.price * (1 - discount/100)).toFixed(2)}
          </span>
          <span className="text-gray-400 text-sm line-through">
            ₹{product.price}
          </span>
        </div>
        
        {/* Rating with stars */}
        <div className="flex items-center mt-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i} 
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating.rate) ? 'text-yellow-400' : 'text-gray-300'}`}
                aria-hidden="true" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="currentColor" 
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.rating.count})</span>
        </div>
      </div>
      
      {/* Main add to cart button */}
      <div className="px-5 pb-5">
        <button
          className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-blue-500/20"
          onClick={() => handleAddToCart(product)}
        >
          <FaShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
