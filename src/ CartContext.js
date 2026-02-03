import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

const getDefaultCart = (products = []) => {
  const cartObj = {};
  products.forEach(product => {
    cartObj[product.id] = 0;
  });
  return cartObj;
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : {};
    } catch (e) {
      console.error("Failed to load cart from localStorage:", e);
      return {};
    }
  });

  const [prod, setProd] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products once
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products?limit=0");
        const data = await response.json();
        if (data.products) {
          setProd(data.products);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Initialize cart when products are loaded
  useEffect(() => {
    if (!loading && prod.length > 0) {
      setCart(prevCart => {
        const defaultCart = getDefaultCart(prod);
        return { ...defaultCart, ...prevCart };
      });
    }
  }, [loading, prod]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId) => {
    setCart(prevCart => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }));
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => ({
      ...prevCart,
      [productId]: Math.max((prevCart[productId] || 0) - 1, 0),
    }));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, prod, loading }}>
      {children}
    </CartContext.Provider>
  );
}
