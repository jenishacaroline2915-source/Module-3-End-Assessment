import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { SearchContext } from "../context/SearchContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { search, setSearch } = useContext(SearchContext);
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDark = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 shadow transition-colors duration-300">
      <h1 className="text-xl font-bold text-purple-600">SkillSwap</h1>
      <input
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-1 rounded w-64 text-black"
      />

      <div className="flex gap-4 items-center">
        <Link to="/">Home</Link>

        {user && <Link to="/profile">Profile</Link>}

        {user?.role === "student" && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
          </>
        )}

        {user?.role === "instructor" && (
           <>
       
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/instructor">Add Course</Link>
        
          </>
          
        )}

        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/signup">Signup</Link>}

        {user && (
          <>
            <span className="font-semibold">Hi!!{user.name}</span>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="text-red-500"
            >
              Logout
            </button>
          </>
        )}

      
        <button
          onClick={toggleDark}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 transition"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}