import React from 'react';
import ProductList from './components/productlist';
import products from './data/products.json';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <h1 className="text-center text-4xl font-bold p-6 bg-green-500 text-white">
        PRODUCT LIST
      </h1>


      <ProductList products={products} />
    </div>
  );
}

export default App;
