import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 border p-4 mb-4 rounded-lg bg-white dark:bg-gray-800 shadow"
          >

            <img
              src={item.image}
              className="w-40 h-24 object-cover rounded"
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm text-gray-500">{item.instructor}</p>

              <div className="flex gap-3 mt-2">

                <button
                  onClick={() => addToCart(item)}
                  className="bg-purple-600 text-white px-3 py-1 rounded"
                >
                  Move to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>

              </div>
            </div>

            <div className="font-bold text-lg">
              ₹{item.price}
            </div>

          </div>
        ))
      )}

    </div>
  );
}