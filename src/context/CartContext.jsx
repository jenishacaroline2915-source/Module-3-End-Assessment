import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const cartKey = user ? `cart_${user.id}` : "cart_guest";

  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(stored);
  }, [cartKey]);


  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, cartKey]);

  
  const addToCart = (course) => {
    const currentUser = JSON.parse(localStorage.getItem("user"));

    if (!currentUser) {
      alert("Please login to add items to cart ⚠️");
      return;
    }

    setCart((prev) => {
      if (prev.find((item) => item.id === course.id)) {
        alert("Already in cart ⚠️");
        return prev;
      }
      return [...prev, course];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

 
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}