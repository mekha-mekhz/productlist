import React, { useState } from "react";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/Categoryfilter";
import productsData from "./data/products.json";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");


  const categories = [...new Set(productsData.map((p) => p.category))];


  let filteredProducts = productsData;
  if (selectedCategory !== "All") {
    filteredProducts = productsData.filter(
      (p) => p.category === selectedCategory
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛍 Product Listing</h1>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
