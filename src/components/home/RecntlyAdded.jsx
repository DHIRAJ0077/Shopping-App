// "use client";

// import React, { useEffect, useState } from "react";
// import ProductBox from "@/components/ProductBox";

// function RecntlyAdded() {
//   const [products, setProducts] = useState([]);

//   const getProduct = async () => {
//     try {
//       const response = await fetch("https://fakestoreapi.com/products");
//       const data = await response.json();
      
//       setProducts(data);
//     } catch (error) {
//       console.error("Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     getProduct();
//   }, []);

//   return (
//     <div className="flex flex-col">
//       <h1 className="text-8xl font-bold text-center mb-6">Feature Product</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 ">
//         {products.map((prod) => (
//           <ProductBox key={prod.id} product={prod} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default RecntlyAdded;
