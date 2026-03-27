import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const key = user ? `wishlist_${user.id}` : "wishlist_guest";


  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(key)) || [];
    setWishlist(stored);
  }, [key]);


  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(wishlist));
  }, [wishlist, key]);


  const addToWishlist = (course) => {
    const currentUser = JSON.parse(localStorage.getItem("user"));

    if (!currentUser) {
      alert("Please login to add to wishlist ⚠️");
      return;
    }

    setWishlist((prev) => {
      if (prev.find((item) => item.id === course.id)) {
        alert("Already in wishlist ⚠️");
        return prev;
      }
      return [...prev, course];
    });
  };

  
  const removeFromWishlist = (id) => {
    setWishlist((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}