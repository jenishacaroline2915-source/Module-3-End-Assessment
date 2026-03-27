import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Player() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    API.get(`/courses/${id}`).then(res => setCourse(res.data));
  }, [id]);

  if (!course) return <p>Loading...</p>;

  return (
    <div className="flex h-screen">

    
      <div className="w-64 bg-gray-900 text-white p-4 overflow-y-auto">
        <h2 className="font-bold mb-4">Course Content</h2>

        {course.lessons.map((lesson, i) => (
          <div key={i} className="mb-3 cursor-pointer hover:text-purple-400">
            ▶ {lesson}
          </div>
        ))}
      </div>

      <div className="flex-1 flex items-center justify-center bg-black">
        <video controls className="w-3/4 rounded">
          <source src={course.video} />
        </video>
      </div>

    </div>
  );
}