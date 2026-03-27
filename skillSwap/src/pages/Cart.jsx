import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart = [], removeFromCart, clearCart } = useContext(CartContext);

  const handleCheckout = () => {
    if (!cart || cart.length === 0) {
      return alert("Cart is empty");
    }

    const enrolled =
      JSON.parse(localStorage.getItem("enrolled")) || [];

    const updated = [
      ...enrolled,
      ...cart.filter(
        (c) => !enrolled.find((e) => e.id === c.id)
      ),
    ];

    localStorage.setItem("enrolled", JSON.stringify(updated));

    clearCart();

    alert("Checkout successful 🎉");
  };

  // ✅ Total price
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row gap-4 border p-4 mb-4 rounded shadow-sm"
            >
              {/* ✅ SAFE IMAGE FIX */}
              <img
                src={
                  item.image && !item.image.startsWith("blob:")
                    ? item.image
                    : "https://via.placeholder.com/300x200"
                }
                alt={item.title}
                className="w-full md:w-40 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-lg">
                  {item.title}
                </h2>

                <p className="text-gray-500 text-sm">
                  {item.instructor || "Unknown Instructor"}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 mt-2 hover:underline"
                >
                  Remove
                </button>
              </div>

              <div className="font-bold text-lg text-purple-600">
                ₹{item.price}
              </div>
            </div>
          ))}

          {/* ✅ TOTAL + ACTIONS */}
          <div className="border-t pt-4 mt-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">
              Total: ₹{total}
            </h2>

            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Clear Cart
              </button>

              <button
                onClick={handleCheckout}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}