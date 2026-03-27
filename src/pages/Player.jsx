import { useParams, useNavigate } from "react-router-dom";

export default function Player() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleComplete = () => {
  localStorage.setItem(`progress_${user.id}_${id}`, 100);
  localStorage.setItem(`certificate_${user.id}_${id}`, "true");

  alert("🎉 Course Completed!");
  navigate("/dashboard");
};

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Video Player 🎥</h1>

      <div className="bg-black h-64 flex items-center justify-center text-white">
        Video Playing...
      </div>

      <button
        onClick={handleComplete}
        className="bg-green-600 text-white px-6 py-2 mt-4 rounded"
      >
        Mark as Completed
      </button>
    </div>
  );
}