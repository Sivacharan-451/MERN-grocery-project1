
import React from "react";
import { Link } from "react-router-dom";
import {
    FiFacebook,
    FiInstagram,
    FiTwitter,
    FiMail,
    FiPhone
} from "react-icons/fi";

const Footer = () => {

    return (

        <footer className="bg-gray-900 text-gray-300">

            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            ShopSphere.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-gray-400">
                            Your one-stop shopping destination.
                            Discover quality products at great prices
                            and enjoy a better shopping experience.
                        </p>

                        <div className="flex gap-4 mt-5">
                            <FiFacebook size={20} />
                            <FiInstagram size={20} />
                            <FiTwitter size={20} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <Link to="/" className="hover:text-white">Home</Link>
                            <Link to="/products" className="hover:text-white">Products</Link>
                            <Link to="/cart" className="hover:text-white">Shopping Cart</Link>
                            <Link to="/login" className="hover:text-white">Login</Link>
                        </div>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Customer Support
                        </h3>

                        <div className="flex flex-col gap-4 text-sm">
                            <p>Help Center</p>
                            <p>Shipping Information</p>
                            <p>Returns & Refunds</p>
                            <p>Privacy Policy</p>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-5">
                            Contact Us
                        </h3>

                        <div className="flex flex-col gap-4 text-sm">
                            <p className="flex items-center gap-3">
                                <FiMail /> support@shopsphere.com
                            </p>

                            <p className="flex items-center gap-3">
                                <FiPhone /> +91 9876543210
                            </p>
                        </div>
                    </div>

                </div>

                <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} ShopSphere. All rights reserved.
                </div>

            </div>

        </footer>
    );
};

export default Footer;
