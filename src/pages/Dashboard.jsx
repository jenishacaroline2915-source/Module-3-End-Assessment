import { useEffect, useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { generateCertificate } from "../utils/generateCertificate";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" />;

  const enrolledKey = `enrolled_${user.id}`;

  useEffect(() => {
    const enrolled =
      JSON.parse(localStorage.getItem(enrolledKey)) || [];
    setCourses(enrolled);
  }, [enrolledKey, refresh]);

  const getProgress = (courseId) => {
    return (
      Number(
        localStorage.getItem(`progress_${user.id}_${courseId}`)
      ) || 0
    );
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
    navigate("/login");
  };

  const active = (path) =>
    location.pathname === path
      ? "text-purple-600 font-semibold"
      : "hover:text-purple-600";

  const hasCertificate = (courseId) => {
    return localStorage.getItem(
      `certificate_${user.id}_${courseId}`
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">

   
      <button
        onClick={() => setShowSidebar(!showSidebar)}
        className="md:hidden fixed top-4 left-4 z-50 bg-purple-600 text-white px-3 py-2 rounded"
      >
        ☰
      </button>

    
      <div
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 p-6 shadow transform ${
          showSidebar ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 z-40`}
      >
        <div className="flex flex-col justify-between h-full">
          <div>
            <h2 className="text-xl font-bold mb-6">My Learning</h2>

            <ul className="space-y-4 text-sm">
              <li
                onClick={() => navigate("/dashboard")}
                className={`cursor-pointer ${active("/dashboard")}`}
              >
                Dashboard
              </li>
              <li onClick={() => navigate("/")}>Browse Courses</li>
              <li onClick={() => navigate("/wishlist")}>Wishlist</li>
              <li onClick={() => navigate("/cart")}>Cart</li>
              <li onClick={() => navigate("/profile")}>Profile</li>
            </ul>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 rounded mt-6"
          >
            Logout
          </button>
        </div>
      </div>

 
      <div className="flex-1 p-4 sm:p-6">

        <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">
          Welcome back, {user.name} 👋
        </h1>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6">

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow text-center">
            <p className="text-gray-500 text-sm">Enrolled</p>
            <h2 className="text-2xl font-bold">{courses.length}</h2>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow text-center">
            <p className="text-gray-500 text-sm">Completed</p>
            <h2 className="text-2xl font-bold">{completed}</h2>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow text-center">
            <p className="text-gray-500 text-sm">Avg Progress</p>
            <h2 className="text-2xl font-bold">{avg}%</h2>
          </div>

        </div>


        {courses.length === 0 ? (
          <p className="text-gray-500 text-center">
            You haven’t enrolled in any courses yet.
          </p>
        ) : (
          <>
            <h2 className="text-lg sm:text-xl font-semibold mb-4">
              Continue Learning
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

              {courses.map((course) => {
                const progress = getProgress(course.id);

                return (
                  <div
                    key={course.id}
                    className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:scale-105 transition"
                  >
                    <img
                      src={course.image || "/images/course.jpg"}
                      className="h-36 w-full object-cover rounded"
                    />

                    <h3 className="mt-2 font-semibold text-sm sm:text-base">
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

            
                    {progress < 100 ? (
                      <button
                        onClick={() =>
                          navigate(`/player/${course.id}`)
                        }
                        className="bg-purple-600 text-white px-4 py-2 mt-3 rounded w-full"
                      >
                        Continue
                      </button>
                    ) : (
                      <button className="bg-green-600 text-white px-4 py-2 mt-3 rounded w-full">
                        Completed ✅
                      </button>
                    )}

                 
                    {progress === 100 && hasCertificate(course.id) && (
                      <button
                        onClick={() =>
                          generateCertificate(user.name, course.title)
                        }
                        className="bg-blue-600 text-white px-4 py-2 mt-2 rounded w-full"
                      >
                        Certificate 🎓
                      </button>
                    )}
                  </div>
                );
              })}

            </div>
          </>
        )}
      </div>
    </div>
  );
}