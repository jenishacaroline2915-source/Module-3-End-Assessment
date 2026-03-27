import { useState } from "react";

export default function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");

  const addReview = () => {
    setReviews([...reviews, text]);
    setText("");
  };

  return (
    <div className="mt-6">
      <h2 className="font-bold text-xl mb-3">⭐ Reviews</h2>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 flex-1"
        />
        <button onClick={addReview} className="bg-purple-600 text-white px-4">
          Add
        </button>
      </div>

      {reviews.map((r, i) => (
        <div key={i} className="border p-3 mt-2 rounded">
          {r}
        </div>
      ))}
    </div>
  );
}