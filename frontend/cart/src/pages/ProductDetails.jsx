
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiShoppingCart, FiArrowLeft } from "react-icons/fi";
import { useCart } from "../context/CartContext";

import API from "../services/api";

const ProductDetails = () => {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { refreshCart } = useCart();

    // Fetch selected product
    useEffect(() => {

        const fetchProduct = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await API.get("/api/show-products");

                const allProducts = response.data.newProducts || [];

                const selectedProduct = allProducts.find(
                    (item) => item._id === id
                );

                if (!selectedProduct) {
                    setError("Product not found.");
                } else {
                    setProduct(selectedProduct);
                }

            } catch (error) {
                console.log(error);
                setError("Unable to load product details.");

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    // Quantity controls
    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    const decreaseQuantity = () => {
        setQuantity((prev) => Math.max(1, prev - 1));
    };

    // Add to cart
    const handleAddToCart = async () => {

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login before adding products to cart.");
                return;
            }

            const response = await API.post(
                "/cart/add-to-cart",
                {
                    productId: product._id,
                    quantity: quantity
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            await refreshCart();

            alert(response.data.message || "Product added to cart!");

        } catch (error) {
            console.log(error);

            if (error.response?.status === 401 ||
                error.response?.status === 403) {
                alert("Your login session is invalid. Please login again.");
            } else {
                alert(error.response?.data?.msg || "Unable to add product to cart.");
            }
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20 text-gray-500">
                Loading product details...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800">
                    {error || "Product not found"}
                </h2>

                <Link
                    to="/products"
                    className="inline-block mt-5 text-indigo-600"
                >
                    Back to Products
                </Link>
            </div>
        );
    }

    const imageSrc = product.image
        ? `http://localhost:3000${product.image}`
        : "https://placehold.co/600x500?text=No+Image";

    return (

        <div className="min-h-screen bg-gray-50 py-12">

            <div className="max-w-6xl mx-auto px-6">

                <Link
                    to="/products"
                    className="flex items-center gap-2 text-indigo-600 mb-8"
                >
                    <FiArrowLeft />
                    Back to Products
                </Link>

                <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Product Image */}
                    <div className="bg-gray-100 rounded-xl overflow-hidden h-80 md:h-[450px]">
                        <img
                            src={imageSrc}
                            alt={product.name}
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center">

                        <p className="text-indigo-600 font-semibold uppercase">
                            {product.category}
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
                            {product.name}
                        </h1>

                        <p className="text-gray-500 leading-7 mt-5">
                            {product.desc}
                        </p>

                        <div className="mt-6">

                            <p className="text-3xl font-bold text-gray-900">
                                ₹{product.price}
                            </p>

                            <p className="text-gray-500 mt-1">
                                Unit: {product.unit}
                            </p>

                        </div>

                        <div className="mt-8">

                            <p className="font-semibold text-gray-700 mb-3">
                                Select Quantity
                            </p>

                            <div className="flex items-center gap-5">

                                <button
                                    onClick={decreaseQuantity}
                                    className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100"
                                >
                                    -
                                </button>

                                <span className="text-xl font-semibold">
                                    {quantity}
                                </span>

                                <button
                                    onClick={increaseQuantity}
                                    className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="mt-8 flex items-center justify-center gap-3 bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                            <FiShoppingCart size={20} />
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default ProductDetails;
