
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";

import API from "../services/api";

const Cart = () => {

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updating, setUpdating] = useState(false);

    // Get JWT token
    const getHeaders = () => ({
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    // Fetch cart
    const fetchCart = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await API.get(
                "/cart/cart-details",
                { headers: getHeaders() }
            );

            setCartItems(response.data.cart.items || []);

        } catch (err) {
            console.log(err);

            if (err.response?.status === 404) {
                setCartItems([]);
            } else {
                setError(
                    err.response?.data?.msg ||
                    "Unable to load cart."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            setError("Please login to view your cart.");
            setLoading(false);
            return;
        }

        fetchCart();
    }, []);

    // Update quantity
    const updateQuantity = async (productId, quantity) => {

        try {
            setUpdating(true);

            await API.put(
                "/cart/update-cart",
                {
                    productId,
                    quantity
                },
                {
                    headers: getHeaders()
                }
            );

            await fetchCart();

        } catch (err) {
            console.log(err);
            alert(err.response?.data?.msg || "Unable to update quantity.");

        } finally {
            setUpdating(false);
        }
    };

    // Remove product
    const removeProduct = async (productId) => {

        try {
            setUpdating(true);

            await API.delete(
                `/cart/delete/${productId}`,
                {
                    headers: getHeaders()
                }
            );

            await fetchCart();

        } catch (err) {
            console.log(err);
            alert("Unable to remove product.");

        } finally {
            setUpdating(false);
        }
    };

    // Calculate total
    const totalPrice = cartItems.reduce((total, item) => {

        return total +
            (Number(item.product?.price) || 0) * item.quantity;

    }, 0);

    if (loading) {
        return (
            <div className="text-center py-20 text-gray-500">
                Loading your cart...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20">

                <h2 className="text-xl font-bold text-gray-800">
                    {error}
                </h2>

                <Link
                    to="/login"
                    className="inline-block mt-5 bg-indigo-600 text-white px-6 py-3 rounded-lg"
                >
                    Login Now
                </Link>

            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gray-50 py-12">

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-3xl font-bold text-gray-800 mb-8">
                    Shopping Cart
                </h1>

                {cartItems.length === 0 ? (

                    /* Empty Cart */
                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">

                        <FiShoppingBag
                            size={65}
                            className="mx-auto text-gray-300"
                        />

                        <h2 className="text-2xl font-bold text-gray-800 mt-5">
                            Your cart is empty
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Explore our products and add something you love.
                        </p>

                        <Link
                            to="/products"
                            className="inline-block mt-6 bg-indigo-600 text-white px-7 py-3 rounded-lg hover:bg-indigo-700"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-5">

                            {cartItems.map((item) => {

                                const product = item.product;

                                if (!product) return null;

                                const imageSrc = product.image
                                    ? `http://localhost:3000${product.image}`
                                    : "https://placehold.co/200x200?text=No+Image";

                                return (

                                    <div
                                        key={product._id}
                                        className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row gap-5"
                                    >

                                        {/* Image */}
                                        <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden">

                                            <img
                                                src={imageSrc}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                            />

                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1">

                                            <h3 className="text-lg font-bold text-gray-800">
                                                {product.name}
                                            </h3>

                                            <p className="text-indigo-600 text-sm mt-1">
                                                {product.category}
                                            </p>

                                            <p className="font-bold text-xl mt-3">
                                                ₹{product.price}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {product.unit}
                                            </p>

                                        </div>

                                        {/* Quantity and Remove */}
                                        <div className="flex flex-col justify-between items-start sm:items-end gap-4">

                                            <button
                                                disabled={updating}
                                                onClick={() => removeProduct(product._id)}
                                                className="text-red-500 hover:text-red-700 flex items-center gap-2"
                                            >
                                                <FiTrash2 />
                                                Remove
                                            </button>

                                            <div className="flex items-center gap-4">

                                                <button
                                                    disabled={updating}
                                                    onClick={() =>
                                                        updateQuantity(
                                                            product._id,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="w-9 h-9 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
                                                >
                                                    -
                                                </button>

                                                <span className="font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    disabled={updating}
                                                    onClick={() =>
                                                        updateQuantity(
                                                            product._id,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="w-9 h-9 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
                                                >
                                                    +
                                                </button>

                                            </div>

                                            <p className="font-semibold text-gray-700">
                                                Subtotal: ₹{(
                                                    Number(product.price) *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </p>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

                            <h2 className="text-xl font-bold text-gray-800 mb-6">
                                Order Summary
                            </h2>

                            <div className="flex justify-between mb-4 text-gray-600">
                                <span>Items</span>
                                <span>{cartItems.reduce(
                                    (sum, item) => sum + item.quantity, 0
                                )}</span>
                            </div>

                            <div className="flex justify-between mb-4 text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between mb-5 text-gray-600">
                                <span>Delivery</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <hr className="mb-5" />

                            <div className="flex justify-between text-xl font-bold text-gray-900">
                                <span>Total</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>

                            <button
                                disabled={updating}
                                className="w-full mt-7 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
                                onClick={() => alert("Checkout will be implemented next.")}
                            >
                                Proceed to Checkout
                            </button>

                            <Link
                                to="/products"
                                className="block text-center mt-5 text-indigo-600 font-medium"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
};

export default Cart;
