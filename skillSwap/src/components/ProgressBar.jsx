import { useEffect, useState } from "react";
import API from "../services/api";
import ProgressBar from "../components/ProgressBar";

export default function Dashboard() {
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    API.get("/progress").then(res => setProgress(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Learning</h1>

      {progress.map(p => (
        <div key={p.id} className="mb-4">
          <h2>Course ID: {p.courseId}</h2>
          <ProgressBar progress={p.completed} />
        </div>
      ))}
    </div>
  );
}