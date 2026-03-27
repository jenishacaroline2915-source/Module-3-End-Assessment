import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import CourseCard from "../components/CourseCard";
import { SearchContext } from "../context/SearchContext";

export default function Home() {
  const [courses, setCourses] = useState([]);
  const { search } = useContext(SearchContext);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    API.get("/courses")
      .then((res) => setCourses(res.data))
      .catch(console.log);
  }, []);

  const filtered = courses.filter(
    (course) =>
      (category === "All" || course.category === category) &&
      course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-4 sm:px-6 md:px-8 py-6">


      <div className="bg-purple-600 text-white text-center py-10 rounded mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Learn Without Limits 🚀
        </h1>
        <p className="mt-2 text-sm sm:text-base">
          Start your journey today
        </p>
      </div>

    
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "Development", "Design", "Business"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded ${
              category === cat
                ? "bg-purple-600 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.length === 0 ? (
          <p>No courses found</p>
        ) : (
          filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        )}
      </div>
    </div>
  );
}