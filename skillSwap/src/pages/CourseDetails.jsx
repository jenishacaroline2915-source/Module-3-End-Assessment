import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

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
    courseId: course.id
  });

  alert("Purchased 🎉");
  navigate("/dashboard");
};
  useEffect(() => {
    API.get(`/courses/${id}`).then(res => setCourse(res.data));
  }, [id]);

  if (!course) return <p>Loading...</p>;

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">

    
      <div className="bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="mt-2 text-gray-300">{course.description}</p>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-yellow-400">{course.rating}</span>
          <span>⭐⭐⭐⭐⭐</span>
          <span className="text-sm">(1200 students)</span>
        </div>

        <p className="mt-2 text-sm">Created by {course.instructor}</p>
      </div>

   
      <div className="flex max-w-6xl mx-auto mt-6 gap-6 px-4">

  
        <div className="flex-1">

       
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-3">What you'll learn</h2>

            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>✔ Build real-world projects</li>
              <li>✔ Master React & APIs</li>
              <li>✔ Learn backend integration</li>
              <li>✔ Deploy full-stack apps</li>
            </ul>
          </div>

      
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow mt-6">
            <h2 className="text-xl font-bold mb-3">Course Content</h2>

            {course.lessons.map((lesson, index) => (
              <div key={index} className="border p-3 mb-2 rounded">
                ▶ {lesson}
              </div>
            ))}
          </div>

        </div>

       
        <div className="w-80">

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow sticky top-20">

      
            <video
              src={course.video}
              controls
              className="w-full rounded"
            />

            <h2 className="text-2xl font-bold mt-3">
              ₹{course.price}
            </h2>

            <button
  onClick={() => addToCart(course)}
  className="bg-purple-600 text-white w-full py-2 mt-3 rounded"
>
  Add to Cart
</button>

            <button
  onClick={handleBuy}
  className="bg-green-600 text-white w-full py-2 mt-2 rounded"
>
  Buy Now
</button>

            <button
  onClick={() => addToWishlist(course)}
  className="border w-full py-2 mt-2 rounded"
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