
import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    useLocation
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

// Customer Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Cart from "./pages/Cart";

// Admin Pages
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

// Context
import { CartProvider } from "./context/CartContext";


const AppLayout = () => {

    const location = useLocation();

    // Check whether current page is an admin page
    const isAdminPage = location.pathname.startsWith("/admin");

    return (
        <>

            {/* Navbar - Customer Pages Only */}
            {!isAdminPage && <Navbar />}

            <Routes>

                {/* ================= CUSTOMER ROUTES ================= */}

                {/* Home */}
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Products */}
                <Route
                    path="/products"
                    element={<Products />}
                />

                {/* Product Details */}
                <Route
                    path="/product/:id"
                    element={<ProductDetails />}
                />

                {/* Customer Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Protected Cart */}
                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />


                {/* ================= ADMIN ROUTES ================= */}

                {/* Admin Login */}
                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* Protected Admin Dashboard */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <AdminProtectedRoute>
                            <AdminDashboard />
                        </AdminProtectedRoute>
                    }
                />


                {/* ================= 404 PAGE ================= */}

                <Route
                    path="*"
                    element={
                        <div className="min-h-screen flex flex-col items-center justify-center">

                            <h1 className="text-5xl font-bold text-gray-800">
                                404
                            </h1>

                            <p className="text-gray-500 mt-3">
                                Page Not Found
                            </p>

                        </div>
                    }
                />

            </Routes>

            {/* Footer - Customer Pages Only */}
            {!isAdminPage && <Footer />}

        </>
    );
};


function App() {

    return (

        <BrowserRouter>

            <CartProvider>

                <AppLayout />

            </CartProvider>

        </BrowserRouter>

    );
}

export default App;
