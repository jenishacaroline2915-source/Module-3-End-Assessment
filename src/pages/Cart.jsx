import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart = [], removeFromCart, clearCart } = useContext(CartContext);

  const user = JSON.parse(localStorage.getItem("user"));
  const enrolledKey = user ? `enrolled_${user.id}` : "enrolled_guest";

  const handleCheckout = () => {
    if (!cart || cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const enrolled =
      JSON.parse(localStorage.getItem(enrolledKey)) || [];

    const updated = [
      ...enrolled,
      ...cart.filter(
        (c) => !enrolled.find((e) => e.id === c.id)
      ),
    ];

    localStorage.setItem(enrolledKey, JSON.stringify(updated));

    clearCart();
    alert("Checkout successful 🎉");
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  return (
    <div className="px-4 sm:px-6 md:px-8 py-6 max-w-6xl mx-auto">

  
      <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">
        Shopping Cart 🛒
      </h1>

      
      {!cart || cart.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          Your cart is empty
        </p>
      ) : (
        <>
      
          <div className="space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 border p-4 rounded-xl shadow-sm bg-white dark:bg-gray-800"
              >
           
                <img
                  src={item.image || "/images/course.jpg"}
                  alt={item.title}
                  className="w-full sm:w-40 h-28 object-cover rounded"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/images/course.jpg";
                  }}
                />

               
                <div className="flex-1 flex flex-col justify-between">

                  <div>
                    <h2 className="font-semibold text-base sm:text-lg">
                      {item.title || "Untitled Course"}
                    </h2>

                    <p className="text-gray-500 text-sm">
                      {item.instructor || "Unknown Instructor"}
                    </p>
                  </div>

                  
                  <div className="flex justify-between items-center mt-3 sm:hidden">
                    <span className="font-bold text-purple-600">
                      ₹{item.price || 0}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

            
                <div className="hidden sm:flex flex-col justify-between items-end">
                  <span className="font-bold text-lg text-purple-600">
                    ₹{item.price || 0}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

          </div>

          
          <div className="mt-8 border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

            <h2 className="text-lg sm:text-xl font-bold">
              Total: ₹{total}
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

              <button
                onClick={clearCart}
                className="w-full sm:w-auto bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
              >
                Clear Cart
              </button>

              <button
                onClick={handleCheckout}
                className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded"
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