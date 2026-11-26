
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiUser, FiShield } from "react-icons/fi";
import { useCart } from "../context/CartContext";

import API from "../services/api";

const Login = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const { refreshCart } = useCart();

    // Send OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setMessage("");

        try {

            const response = await API.post("/email/send-otp", {
                name,
                email
            });

            setOtpSent(true);
            setMessage(response.data.message);

        } catch (err) {

            setError(
                err.response?.data?.msg ||
                err.response?.data?.message ||
                "Unable to send OTP. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // Verify OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setMessage("");

        try {

            const response = await API.post("/email/verify-otp", {
                email,
                otp
            });

            // Store JWT token
            localStorage.setItem("token", response.data.token);
            await refreshCart();

            setMessage("Login successful!");

            // Navigate to homepage
            navigate("/");

        } catch (err) {

            setError(
                err.response?.data?.msg ||
                err.response?.data?.message ||
                "Invalid OTP. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

            <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

                {/* Heading */}
                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-indigo-600">
                        ShopSphere
                    </h1>

                    <h2 className="text-2xl font-bold text-gray-800 mt-5">
                        {otpSent ? "Verify OTP" : "Welcome Back"}
                    </h2>

                    <p className="text-gray-500 mt-2">
                        {otpSent
                            ? `Enter the OTP sent to ${email}`
                            : "Login or create your account using email."
                        }
                    </p>

                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-5 text-sm">
                        {error}
                    </div>
                )}

                {/* Success Message */}
                {message && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5 text-sm">
                        {message}
                    </div>
                )}

                {!otpSent ? (

                    /* Email Form */
                    <form onSubmit={handleSendOtp}>

                        <div className="mb-5">

                            <label className="block text-gray-700 font-medium mb-2">
                                Your Name
                            </label>

                            <div className="relative">

                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-indigo-500"
                                />

                            </div>

                        </div>

                        <div className="mb-6">

                            <label className="block text-gray-700 font-medium mb-2">
                                Email Address
                            </label>

                            <div className="relative">

                                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-indigo-500"
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </button>

                    </form>

                ) : (

                    /* OTP Verification Form */
                    <form onSubmit={handleVerifyOtp}>

                        <div className="mb-6">

                            <label className="block text-gray-700 font-medium mb-2">
                                Enter OTP
                            </label>

                            <div className="relative">

                                <FiShield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength={6}
                                    pattern="[0-9]{6}"
                                    required
                                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-indigo-500 tracking-widest"
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setOtpSent(false);
                                setOtp("");
                                setError("");
                                setMessage("");
                            }}
                            className="w-full mt-4 text-indigo-600 font-medium"
                        >
                            Change Email
                        </button>

                    </form>

                )}

                <div className="text-center mt-7">

                    <Link to="/" className="text-gray-500 hover:text-indigo-600">
                        Back to Home
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default Login;
