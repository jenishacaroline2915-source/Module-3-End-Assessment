import { useEffect, useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" />;

  useEffect(() => {
    const enrolled =
      JSON.parse(localStorage.getItem("enrolled")) || [];
    setCourses(enrolled);
  }, []);

  const getProgress = (id) => {
    return Number(localStorage.getItem(`progress_${id}`)) || 0;
  };

  const completed = courses.filter(
    (c) => getProgress(c.id) === 100
  ).length;

  const avg =
    courses.length > 0
      ? Math.round(
          courses.reduce(
            (acc, c) => acc + getProgress(c.id),
            0
          ) / courses.length
        )
      : 0;


  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };


  const active = (path) =>
    location.pathname === path
      ? "text-purple-600 font-semibold"
      : "hover:text-purple-600";

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">

      <div className="w-64 hidden md:flex flex-col justify-between bg-white dark:bg-gray-800 p-6 shadow">

        <div>
          <h2 className="text-xl font-bold mb-6">My Learning</h2>

          <ul className="space-y-4 text-sm">

            <li
              onClick={() => navigate("/dashboard")}
              className={`cursor-pointer ${active("/dashboard")}`}
            >
              Dashboard
            </li>

            <li
              onClick={() => navigate("/")}
              className="cursor-pointer hover:text-purple-600"
            >
              Browse Courses
            </li>

            <li
              onClick={() => navigate("/wishlist")}
              className={`cursor-pointer ${active("/wishlist")}`}
            >
              Wishlist
            </li>

            <li
              onClick={() => navigate("/cart")}
              className={`cursor-pointer ${active("/cart")}`}
            >
              Cart
            </li>

            <li
              onClick={() => navigate("/profile")}
              className={`cursor-pointer ${active("/profile")}`}
            >
              Profile
            </li>

          </ul>
        </div>

       
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 rounded mt-6"
        >
          Logout
        </button>

      </div>

      
      <div className="flex-1 p-6">

        <h1 className="text-2xl font-bold mb-6">
          Welcome back 👋
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Enrolled</p>
            <h2 className="text-2xl font-bold">{courses.length}</h2>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Completed</p>
            <h2 className="text-2xl font-bold">{completed}</h2>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Avg Progress</p>
            <h2 className="text-2xl font-bold">{avg}%</h2>
          </div>

        </div>

       
        <h2 className="text-xl font-semibold mb-4">
          Continue Learning
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {courses.map((course) => {
            const progress = getProgress(course.id);

            return (
              <div
                key={course.id}
                className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:scale-105 transition"
              >

                <img
                  src={course.image}
                  className="h-36 w-full object-cover rounded"
                />

                <h3 className="mt-2 font-semibold">
                  {course.title}
                </h3>

                <div className="bg-gray-300 h-2 mt-3 rounded">
                  <div
                    className="bg-purple-600 h-2 rounded"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="text-sm mt-1">
                  {progress}% completed
                </p>

                <button
                  onClick={() =>
                    navigate(`/player/${course.id}`)
                  }
                  className="bg-purple-600 text-white px-4 py-2 mt-3 rounded w-full"
                >
                  Continue Learning
                </button>

              </div>
            );
          })}

        </div>

      
        <div className="mt-10 bg-white dark:bg-gray-800 p-6 rounded shadow">

          <h2 className="text-lg font-semibold mb-3">
            Recent Activity
          </h2>

          {courses.slice(0, 3).map((c) => (
            <p key={c.id} className="text-sm text-gray-500">
              You watched <b>{c.title}</b>
            </p>
          ))}

        </div>

      </div>
    </div>
  );
}