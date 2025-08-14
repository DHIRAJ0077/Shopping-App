const getCategory = async () => {
    const response = await fetch("https://fakestoreapi.com/products/categories");
    const data = await response.json();
    return data;  // This will return an array of categories
  }
  
  const getProduct = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    return data;  // This will return an array of product objects
  }
  
  export { getCategory, getProduct };
  