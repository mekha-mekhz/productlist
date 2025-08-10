import React, { useState } from "react";

function ProductCard({ product }) {
    const [showDescription, setShowDescription] = useState(false);

    return (
        <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
            <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain mb-3"
            />
            <h2 className="text-lg font-semibold">{product.title}</h2>
            <p className="text-gray-600">Category: {product.category}</p>
            <p className="text-green-600 font-bold">${product.price}</p>
            <p className="text-yellow-500 text-sm">
                ⭐ {product.rating.rate} ({product.rating.count})
            </p>

            {/* Show description if the button is clicked */}
            {showDescription && (
                <p className="mt-3 text-gray-700">{product.description}</p>
            )}

            <button
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm"
                onClick={() => setShowDescription(true)}
                disabled={showDescription} // Prevents multiple clicks
            >
                See More
            </button>
        </div>
    );
}

export default ProductCard;
