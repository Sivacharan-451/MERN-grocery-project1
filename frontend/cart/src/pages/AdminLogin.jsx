
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const AdminLogin = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await API.post("/admin/admin-login", {
                email,
                password
            });

            localStorage.setItem("adminToken", response.data.token);

            navigate("/admin/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.msg || "Admin login failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
            >
                <h1 className="text-3xl font-bold text-center text-indigo-600">
                    Admin Login
                </h1>

                <p className="text-gray-500 text-center mt-2 mb-8">
                    Sign in to manage your shopping store.
                </p>

                {error && (
                    <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">
                        {error}
                    </p>
                )}

                <label className="block font-medium mb-2">
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Admin email"
                    required
                    className="w-full border rounded-lg p-3 mb-5 outline-none focus:border-indigo-500"
                />

                <label className="block font-medium mb-2">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full border rounded-lg p-3 mb-6 outline-none focus:border-indigo-500"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login as Admin"}
                </button>

            </form>
        </div>
    );
};

export default AdminLogin;
