
import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {

    const imageSrc = product.image
        ? `http://localhost:3000${product.image}`
        : "https://placehold.co/400x300?text=No+Image";

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden">

            <div className="h-52 bg-gray-100">
                <img
                    src={imageSrc}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4">

                <p className="text-sm text-indigo-600 font-medium">
                    {product.category}
                </p>

                <h3 className="text-lg font-bold text-gray-800 mt-2">
                    {product.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    {product.desc}
                </p>

                <div className="flex justify-between items-center mt-4">

                    <div>
                        <p className="text-xl font-bold text-gray-900">
                            ₹{product.price}
                        </p>

                        <p className="text-xs text-gray-500">
                            {product.unit}
                        </p>
                    </div>

                    <Link
                        to={`/product/${product._id}`}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        View Product
                    </Link>

                </div>

            </div>
        </div>
    );
};

export default ProductCard;
