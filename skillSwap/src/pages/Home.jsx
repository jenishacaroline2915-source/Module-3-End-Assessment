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
      .catch((err) => console.log(err));
  }, []);

  const filtered = courses.filter((course) => {
    return (
      (category === "All" || course.category === category) &&
      course.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-6">

      <div className="bg-purple-600 text-white text-center py-12 rounded mb-6">
        <h1 className="text-3xl font-bold">
          Learn Without Limits
        </h1>
        <p className="mt-2">
          Start your journey today 🚀
        </p>
      </div>

      <div className="flex gap-6">

        <div className="w-60 p-4 bg-white dark:bg-gray-800 rounded shadow">

          <h2 className="font-bold mb-3">Categories</h2>

          {["All", "Development", "Design", "Business"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`block mb-2 w-full text-left px-2 py-1 rounded ${
                category === cat
                  ? "bg-purple-600 text-white"
                  : "hover:text-purple-600"
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        
        <div className="flex-1 grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {filtered.length === 0 ? (
            <p>No courses found</p>
          ) : (
            filtered.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          )}

        </div>

      </div>
    </div>
  );
}