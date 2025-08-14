"use client";

import React, { useState, useEffect } from "react";
import { getCategory, getProduct } from "@/library";
import ProductBox from "@/components/ProductBox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HiFilter, HiOutlineAdjustments } from "react-icons/hi";
import { FaSearch, FaShoppingBag, FaSpinner, FaLaptop, FaTshirt, FaGem, FaHome } from "react-icons/fa";

export default function StorePage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);

 
  useEffect(() => {
    const fetchData = async () => {
      const fetchedCategories = await getCategory();
      const fetchedProducts = await getProduct();
      setCategories(fetchedCategories);
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts); 
    };

    fetchData();
  }, []);

  
  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((product) => product.category === selectedCategory);
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, products]);

  
  const handleCartUpdate = (newCartCount) => {
    setCartCount(newCartCount);  
  };

  // Helper function to get category icon
  const getCategoryIcon = (category) => {
    switch (category) {
      case "electronics":
        return <FaLaptop className="text-blue-500" />;
      case "jewelery":
        return <FaGem className="text-purple-500" />;
      case "men's clothing":
      case "women's clothing":
        return <FaTshirt className="text-pink-500" />;
      default:
        return <FaHome className="text-green-500" />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white mb-8 py-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Explore Our Collection</h1>
            <p className="text-white/80 mb-6">Discover premium products with exceptional quality and style</p>
            <div className="flex items-center max-w-md bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent border-none flex-grow px-4 py-2 text-white placeholder-white/70 focus:outline-none"
              />
              <button className="bg-white text-blue-600 rounded-full p-2 mr-1 hover:bg-blue-50 transition-colors">
                <FaSearch />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Category Pills */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <HiOutlineAdjustments className="mr-2" /> Filter by Category
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === "all"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-sm"
                }`}
            >
              <FaShoppingBag className={selectedCategory === "all" ? "text-white" : "text-blue-500"} /> All Products
            </button>

            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-sm"
                  }`}
              >
                {getCategoryIcon(category)}
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Product Count and Sort */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-700">
            <span className="font-semibold text-blue-600">{filteredProducts.length}</span> products found
          </div>
          <Select onValueChange={(value) => console.log(value)}>
            <SelectTrigger className="w-[180px] text-sm border border-gray-200 bg-white shadow-sm rounded-lg">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductBox
                key={product.id}
                product={product}
                onCartUpdate={handleCartUpdate}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <div className="bg-white rounded-xl shadow-md p-8 max-w-md mx-auto">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center">
                    <FaSpinner className="text-blue-500 animate-spin" size={24} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-500">We couldn't find any products matching your criteria.</p>
                <button 
                  onClick={() => setSelectedCategory("all")}
                  className="mt-4 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:shadow-lg transition-all duration-300"
                >
                  View All Products
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
