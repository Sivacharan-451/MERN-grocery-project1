
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import API from "../services/api";
import ProductCard from "../components/ProductCard";

const Home = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch products from backend
    useEffect(() => {

        const fetchProducts = async () => {

            try {
                const response = await API.get("/api/show-products");

                setProducts(response.data.newProducts);

            } catch (error) {
                console.log(error);
                setError("Unable to load products. Please try again.");

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    return (

        <div className="bg-gray-50 min-h-screen">

            {/* Hero Section */}
            <section className="bg-indigo-600 text-white">

                <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">

                    <div className="max-w-xl">

                        <p className="text-indigo-200 font-semibold">
                            WELCOME TO SHOPSPHERE
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold mt-4">
                            Discover Products You'll Love
                        </h1>

                        <p className="mt-5 text-indigo-100 text-lg">
                            Explore amazing products at affordable prices.
                            Enjoy a better shopping experience.
                        </p>

                        <Link
                            to="/products"
                            className="inline-block mt-8 bg-white text-indigo-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100"
                        >
                            Shop Now
                        </Link>

                    </div>

                    <div className="text-9xl mt-10 md:mt-0">
                        🛍️
                    </div>

                </div>

            </section>

            {/* Products Section */}
            <section className="max-w-7xl mx-auto px-6 py-14">

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Our Products
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Explore our latest collection.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="text-indigo-600 font-semibold flex items-center gap-2"
                    >
                        View All <FiArrowRight />
                    </Link>

                </div>

                {/* Loading */}
                {loading && (
                    <p className="text-center py-10 text-gray-500">
                        Loading products...
                    </p>
                )}

                {/* Error */}
                {!loading && error && (
                    <p className="text-center py-10 text-red-500">
                        {error}
                    </p>
                )}

                {/* Empty Products */}
                {!loading && !error && products.length === 0 && (
                    <p className="text-center py-10 text-gray-500">
                        No products available.
                    </p>
                )}

                {/* Product Grid */}
                {!loading && !error && products.length > 0 && (

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                        {products.slice(0, 8).map((product) => (

                            <ProductCard
                                key={product._id}
                                product={product}
                            />

                        ))}

                    </div>

                )}

            </section>

        </div>

    );
};

export default Home;
