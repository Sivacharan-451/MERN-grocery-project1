
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const AdminDashboard = () => {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        name: "",
        desc: "",
        price: "",
        category: "",
        unit: ""
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("adminToken");

    // Fetch products
    const fetchProducts = async () => {

        try {
            const response = await API.get("/api/show-products");

            setProducts(response.data.newProducts || []);

        } catch (err) {
            console.log(err);
            setError("Unable to fetch products.");
        }
    };

    useEffect(() => {

        if (!token) {
            navigate("/admin/login");
            return;
        }

        fetchProducts();

    }, []);

    // Handle form inputs
    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    // Add product
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!image) {
            setError("Please select a product image.");
            return;
        }

        try {

            setLoading(true);
            setError("");
            setMessage("");

            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("desc", form.desc);
            formData.append("price", form.price);
            formData.append("category", form.category);
            formData.append("unit", form.unit);
            formData.append("image", image);

            const response = await API.post(
                "/api/add-product",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.msg || "Product added successfully!");

            setForm({
                name: "",
                desc: "",
                price: "",
                category: "",
                unit: ""
            });

            setImage(null);

            // Reset file input
            document.getElementById("productImage").value = "";

            await fetchProducts();

        } catch (err) {

            console.log(err);

            if (
                err.response?.status === 401 ||
                err.response?.status === 403
            ) {
                localStorage.removeItem("adminToken");
                navigate("/admin/login");
            } else {
                setError(
                    err.response?.data?.msg ||
                    "Unable to add product."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    // Admin logout
    const handleLogout = () => {

        localStorage.removeItem("adminToken");

        navigate("/admin/login");
    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Admin Dashboard
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage your shopping products.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
                    >
                        Logout
                    </button>

                </div>

                {/* Add Product Form */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-10">

                    <h2 className="text-2xl font-bold mb-6">
                        Add New Product
                    </h2>

                    {message && (
                        <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-5">
                            {error}
                        </p>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Product name"
                            required
                            className="border rounded-lg p-3"
                        />

                        <input
                            name="price"
                            type="number"
                            min="0"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="Product price"
                            required
                            className="border rounded-lg p-3"
                        />

                        <input
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="Category"
                            required
                            className="border rounded-lg p-3"
                        />

                        <input
                            name="unit"
                            value={form.unit}
                            onChange={handleChange}
                            placeholder="Unit (e.g. 1 kg, 500 ml)"
                            required
                            className="border rounded-lg p-3"
                        />

                        <textarea
                            name="desc"
                            value={form.desc}
                            onChange={handleChange}
                            placeholder="Product description"
                            required
                            className="border rounded-lg p-3 md:col-span-2"
                            rows="4"
                        />

                        <div className="md:col-span-2">

                            <label className="block font-medium mb-2">
                                Product Image
                            </label>

                            <input
                                id="productImage"
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setImage(e.target.files[0])
                                }
                                required
                                className="border rounded-lg p-3 w-full"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="md:col-span-2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? "Adding Product..." : "Add Product"}
                        </button>

                    </form>

                </div>

                {/* Existing Products */}
                <div className="bg-white rounded-xl shadow-sm p-6">

                    <h2 className="text-2xl font-bold mb-6">
                        Existing Products ({products.length})
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {products.map((product) => (

                            <div
                                key={product._id}
                                className="border rounded-xl overflow-hidden"
                            >

                                <img
                                    src={
                                        product.image
                                            ? `http://localhost:3000${product.image}`
                                            : "https://placehold.co/400x300"
                                    }
                                    alt={product.name}
                                    className="w-full h-40 object-cover"
                                />

                                <div className="p-4">

                                    <h3 className="font-bold text-gray-800">
                                        {product.name}
                                    </h3>

                                    <p className="text-indigo-600 font-semibold mt-2">
                                        ₹{product.price}
                                    </p>

                                    <p className="text-gray-500 text-sm mt-1">
                                        {product.category}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AdminDashboard;
