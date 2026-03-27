import { useState, useEffect } from "react";

export default function ReviewSection({ courseId }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const key = `reviews_${courseId}`;

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(key)) || [];
    setReviews(stored);
  }, [key]);

  const handleSubmit = () => {
    if (!user) return alert("Login required");

    const newReview = {
      id: Date.now(),
      user: user.name,
      rating,
      comment,
    };

    const updated = [newReview, ...reviews];

    setReviews(updated);
    localStorage.setItem(key, JSON.stringify(updated));

    setComment("");
    setRating(5);
  };

  return (
    <div className="mt-10">

      <h2 className="text-xl font-bold mb-4">
        Reviews ⭐
      </h2>

  
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-6">

        <div className="flex gap-2 mb-2">
          {[1,2,3,4,5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className={`text-xl ${
                star <= rating ? "text-yellow-500" : "text-gray-400"
              }`}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border p-2 rounded mb-2 dark:bg-gray-700 dark:text-white"
        />

        <button
          onClick={handleSubmit}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Submit Review
        </button>
      </div>

  
      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet</p>
      ) : (
        reviews.map((r) => (
          <div
            key={r.id}
            className="bg-white dark:bg-gray-800 p-4 mb-3 rounded shadow"
          >
            <h3 className="font-semibold">{r.user}</h3>

            <div className="text-yellow-500">
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </div>

            <p className="text-sm mt-1">{r.comment}</p>
          </div>
        ))
      )}

    </div>
  );
}