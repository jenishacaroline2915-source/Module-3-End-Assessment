import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import API from "../services/api";
import ReviewSection from "../components/ReviewSection";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleBuy = async () => {
    if (!user) {
      alert("Login first");
      return navigate("/login");
    }

    await API.post("/enrollments", {
      userId: user.id,
      courseId: course.id,
    });

    alert("Purchased 🎉");
    navigate("/dashboard");
  };

  useEffect(() => {
    API.get(`/courses/${id}`).then((res) => setCourse(res.data));
  }, [id]);

  if (!course) return <p className="p-6">Loading...</p>;

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">

      
      <div className="bg-gray-900 text-white p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          {course.title}
        </h1>

        <p className="mt-2 text-gray-300 text-sm sm:text-base">
          {course.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
          <span className="text-yellow-400">{course.rating}</span>
          <span>⭐⭐⭐⭐⭐</span>
          <span>(1200 students)</span>
        </div>

        <p className="mt-2 text-sm">
          Created by {course.instructor}
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">

       
        <div className="flex-1 space-y-6">

         
          <div className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded shadow">
            <h2 className="text-lg sm:text-xl font-bold mb-3">
              What you'll learn
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <li>✔ Build real-world projects</li>
              <li>✔ Master React & APIs</li>
              <li>✔ Learn backend integration</li>
              <li>✔ Deploy full-stack apps</li>
            </ul>
          </div>

          
          <div className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded shadow">
            <h2 className="text-lg sm:text-xl font-bold mb-3">
              Course Content
            </h2>

            {course.lessons?.map((lesson, index) => (
              <div
                key={index}
                className="border p-3 mb-2 rounded text-sm"
              >
                ▶ {lesson}
              </div>
            ))}
          </div>

         
          <div className="mt-4">
            <ReviewSection courseId={course.id} />
          </div>
        </div>

        
        <div className="w-full lg:w-80">

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow lg:sticky lg:top-20">

         
            <video
              src={course.video}
              controls
              className="w-full rounded"
            />

          
            <h2 className="text-xl sm:text-2xl font-bold mt-3">
              ₹{course.price}
            </h2>

          
            <button
              onClick={() => addToCart(course)}
              className="bg-purple-600 hover:bg-purple-700 text-white w-full py-2 mt-3 rounded"
            >
              Add to Cart
            </button>

            <button
              onClick={handleBuy}
              className="bg-green-600 hover:bg-green-700 text-white w-full py-2 mt-2 rounded"
            >
              Buy Now
            </button>

            <button
              onClick={() => addToWishlist(course)}
              className="border w-full py-2 mt-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              ❤️ Wishlist
            </button>

            <p className="text-sm mt-3 text-gray-500">
              30-Day Money Back Guarantee
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}