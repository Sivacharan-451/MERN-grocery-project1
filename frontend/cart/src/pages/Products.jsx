
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiFilter } from "react-icons/fi";

import API from "../services/api";
import ProductCard from "../components/ProductCard";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get("search") || "";
    const selectedCategory = searchParams.get("category") || "";

    const [sort, setSort] = useState("default");

    // Fetch products whenever search changes
    useEffect(() => {

        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                let response;

                if (search.trim()) {
                    response = await API.get(
                        `/api/search?search=${encodeURIComponent(search)}`
                    );

                    setProducts(response.data.search || []);

                } else {
                    response = await API.get("/api/show-products");

                    setProducts(response.data.newProducts || []);
                }

            } catch (error) {
                console.log(error);
                setError("Unable to fetch products.");

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, [search]);

    // Get unique categories
    const categories = [
        ...new Set(products.map((product) => product.category).filter(Boolean))
    ];

    // Filter and sort products
    const filteredProducts = useMemo(() => {

        let result = [...products];

        if (selectedCategory) {
            result = result.filter(
                (product) => product.category === selectedCategory
            );
        }

        if (sort === "low") {
            result.sort(
                (a, b) => Number(a.price) - Number(b.price)
            );
        }

        if (sort === "high") {
            result.sort(
                (a, b) => Number(b.price) - Number(a.price)
            );
        }

        if (sort === "name") {
            result.sort(
                (a, b) => a.name.localeCompare(b.name)
            );
        }

        return result;

    }, [products, selectedCategory, sort]);

    const handleSearch = (e) => {
        const value = e.target.value;

        if (value.trim()) {
            setSearchParams({ search: value });
        } else {
            setSearchParams({});
        }
    };

    const handleCategory = (e) => {
        const category = e.target.value;

        if (category) {
            const params = new URLSearchParams(searchParams);
            params.set("category", category);
            setSearchParams(params);
        } else {
            const params = new URLSearchParams(searchParams);
            params.delete("category");
            setSearchParams(params);
        }
    };

    return (

        <div className="min-h-screen bg-gray-50">

            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Heading */}
                <div className="mb-8">

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Explore Our Products
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Find the products you are looking for.
                    </p>

                </div>

                {/* Search and Filters */}
                <div className="bg-white p-5 rounded-xl shadow-sm mb-8">

                    <div className="flex flex-col md:flex-row gap-4">

                        {/* Search */}
                        <div className="relative flex-1">

                            <FiSearch
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                size={20}
                            />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={handleSearch}
                                className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 outline-none focus:border-indigo-500"
                            />

                        </div>

                        {/* Category Filter */}
                        <div className="flex items-center gap-2">

                            <FiFilter size={20} className="text-gray-500" />

                            <select
                                value={selectedCategory}
                                onChange={handleCategory}
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
                            >
                                <option value="">All Categories</option>

                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}

                            </select>

                        </div>

                        {/* Sorting */}
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
                        >
                            <option value="default">Sort By</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                            <option value="name">Name: A to Z</option>
                        </select>

                    </div>

                </div>

                {/* Product Count */}
                <div className="mb-6 flex justify-between items-center">

                    <h2 className="text-xl font-semibold text-gray-800">
                        Products ({filteredProducts.length})
                    </h2>

                </div>

                {/* Loading */}
                {loading && (
                    <p className="text-center py-16 text-gray-500">
                        Loading products...
                    </p>
                )}

                {/* Error */}
                {!loading && error && (
                    <p className="text-center py-16 text-red-500">
                        {error}
                    </p>
                )}

                {/* No Products */}
                {!loading && !error && filteredProducts.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-xl">
                        <h2 className="text-xl font-semibold text-gray-700">
                            No products found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Try another search or category.
                        </p>
                    </div>
                )}

                {/* Products Grid */}
                {!loading && !error && filteredProducts.length > 0 && (

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                        {filteredProducts.map((product) => (

                            <ProductCard
                                key={product._id}
                                product={product}
                            />

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Products;
