import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist = [], removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleMoveToCart = (item) => {
    addToCart(item);               
    removeFromWishlist(item.id); 
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <p className="text-gray-500">
          No items in wishlist ❤️
        </p>
      ) : (
        wishlist.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row gap-4 border p-4 mb-4 rounded-lg bg-white dark:bg-gray-800 shadow"
          >

          
            <img
              src={item.image || "/images/course.jpg"}
              alt={item.title}
              className="w-full md:w-40 h-24 object-cover rounded"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/course.jpg";
              }}
            />

            <div className="flex-1">
              <h2 className="font-semibold text-lg">
                {item.title || "Untitled Course"}
              </h2>

              <p className="text-sm text-gray-500">
                {item.instructor || "Unknown Instructor"}
              </p>

              <div className="flex gap-3 mt-3">

              
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded"
                >
                  Move to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>

              </div>
            </div>

       
            <div className="font-bold text-lg">
              ₹{item.price || 0}
            </div>

          </div>
        ))
      )}

    </div>
  );
}