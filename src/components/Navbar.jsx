import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { SearchContext } from "../context/SearchContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { search, setSearch } = useContext(SearchContext);

  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  
  const toggleTheme = () => {
    const html = document.documentElement;

    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  
  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow px-4 py-3">

      <div className="flex justify-between items-center">

       
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold text-purple-600 cursor-pointer"
        >
          SkillSwap
        </h1>

     
        <button
          className="md:hidden text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

       
        <div className="hidden md:flex items-center gap-4">

 
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-1 rounded dark:bg-gray-700"
          />

          <Link to="/">Home</Link>

         
          {user?.role === "student" && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/wishlist">Wishlist</Link>
            </>
          )}

         
          {user?.role === "instructor" && (
            <Link to="/instructor">Instructor</Link>
          )}

        
          {user && <Link to="/profile">Profile</Link>}

       
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/signup"
                className="bg-purple-600 text-white px-3 py-1 rounded"
              >
                Signup
              </Link>
            </>
          )}

        
          {user && (
            <button onClick={handleLogout} className="text-red-500">
              Logout
            </button>
          )}

         
          <button onClick={toggleTheme}>
            {dark ? "☀️" : "🌙"}
          </button>

        </div>
      </div>

    
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3">

         
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-1 rounded dark:bg-gray-700"
          />

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

          {user?.role === "student" && (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
              <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist</Link>
            </>
          )}

          {user?.role === "instructor" && (
            <Link to="/instructor" onClick={() => setMenuOpen(false)}>Instructor</Link>
          )}

          {user && <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>}

         
          {!user && (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>Signup</Link>
            </>
          )}

          {user && (
            <button onClick={handleLogout} className="text-red-500">
              Logout
            </button>
          )}

          <button onClick={toggleTheme}>
            {dark ? "☀️" : "🌙"}
          </button>

        </div>
      )}
    </nav>
  );
}