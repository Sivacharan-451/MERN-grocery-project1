
import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import {
    FiShoppingCart,
    FiSearch,
    FiUser,
    FiLogOut
} from "react-icons/fi";

import { useCart } from "../context/CartContext";

const Navbar = () => {

    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const {
        cartCount,
        setCartItems,
        isAuthenticated,
        setIsAuthenticated
    } = useCart();

    const handleSearch = (e) => {

        e.preventDefault();

        if (search.trim()) {
            navigate(
                `/products?search=${encodeURIComponent(search)}`
            );
        }
    };

    // Logout
    const handleLogout = () => {

        localStorage.removeItem("token");

        setIsAuthenticated(false);

        setCartItems([]);

        navigate("/login");
    };

    return (

        <nav className="bg-white shadow-md sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl font-bold text-indigo-600"
                >
                    ShopSphere.
                </Link>

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="hidden md:flex flex-1 max-w-xl"
                >

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-l-lg outline-none focus:border-indigo-500"
                    />

                    <button
                        type="submit"
                        className="bg-indigo-600 text-white px-5 rounded-r-lg hover:bg-indigo-700"
                    >
                        <FiSearch size={20} />
                    </button>

                </form>

                {/* Navigation */}
                <div className="flex items-center gap-5">

                    <Link
                        to="/"
                        className="hidden md:block text-gray-700 hover:text-indigo-600"
                    >
                        Home
                    </Link>

                    <Link
                        to="/products"
                        className="hidden md:block text-gray-700 hover:text-indigo-600"
                    >
                        Products
                    </Link>

                    {/* Login / Logout */}
                    {isAuthenticated ? (

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-red-600 hover:text-red-700"
                        >
                            <FiLogOut size={19} />
                            <span className="hidden sm:inline">
                                Logout
                            </span>
                        </button>

                    ) : (

                        <Link
                            to="/login"
                            className="flex items-center gap-2 text-gray-700 hover:text-indigo-600"
                        >
                            <FiUser size={19} />
                            <span>Login</span>
                        </Link>

                    )}

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="relative text-gray-700 hover:text-indigo-600"
                    >

                        <FiShoppingCart size={25} />

                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {cartCount}
                        </span>

                    </Link>

                </div>

            </div>

        </nav>

    );
};

export default Navbar;
