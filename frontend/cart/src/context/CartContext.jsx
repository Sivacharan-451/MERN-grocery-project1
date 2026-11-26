
import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import API from "../services/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState([]);

    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
);

    // Fetch cart from backend
    const refreshCart = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            setCartItems([]);
            return;
        }

        try {

            setLoading(true);

            const response = await API.get(
                "/cart/cart-details",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCartItems(response.data.cart?.items || []);

        } catch (error) {

            console.log("Cart fetch error:", error);

            if (
                error.response?.status === 401 ||
                error.response?.status === 403 ||
                error.response?.status === 404
            ) {
                setCartItems([]);
            }

        } finally {
            setLoading(false);
        }
    };

    // Fetch cart when application starts
    useEffect(() => {
        refreshCart();
    }, []);

    // Calculate total cart quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    return (

        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                loading,
                refreshCart,
                setCartItems,
                isAuthenticated,
                setIsAuthenticated
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

// Custom hook
export const useCart = () => useContext(CartContext);

