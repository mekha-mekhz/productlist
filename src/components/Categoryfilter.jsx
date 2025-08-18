import React from "react";

function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
    return (
        <div className="flex flex-wrap gap-3 p-4 bg-gray-100 rounded-lg mb-6">
            {categories.map((category) => {
                let active = selectedCategory === category;

                return (
                    <button
                        key={category}
                        className={
                            active
                                ? "bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
                                : "bg-white text-gray-700 border px-4 py-2 rounded-lg hover:bg-gray-200"
                        }
                        onClick={() => onCategoryChange(category)}
                    >
                        {category}
                    </button>
                );
            })}
            <button
                className={
                    selectedCategory === "All"
                        ? "bg-green-600 text-white px-4 py-2 rounded-lg shadow"
                        : "bg-white text-gray-700 border px-4 py-2 rounded-lg hover:bg-gray-200"
                }
                onClick={() => onCategoryChange("All")}
            >
                All
            </button>
        </div>
    );
}

export default CategoryFilter;
