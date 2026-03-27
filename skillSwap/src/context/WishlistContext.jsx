import { createContext, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (course) => {
    setWishlist((prev) => {
      const exists = prev.find((c) => c.id === course.id);
      if (exists) {
        alert("Already in wishlist");
        return prev;
      }
      alert("Added to wishlist ❤️");
      return [...prev, course];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};