import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";

const theme = localStorage.getItem("theme");

if (theme === "dark") {
  document.documentElement.classList.add("dark");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  
   <SearchProvider><AuthProvider>
    <CartProvider>
      
      <WishlistProvider>
        <App />
      </WishlistProvider>
      
    </CartProvider>
  </AuthProvider>
  </SearchProvider>
);