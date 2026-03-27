import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CourseDetails from "./pages/CourseDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Player from "./pages/Player";
import Profile from "./pages/Profile";
import InstructorDashboard from "./pages/InstructorDashboard";

export default function App() {
  const { user } = useContext(AuthContext);

  // ✅ Theme load
  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <div className="bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          {/* AUTH */}
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" />}
          />

          <Route
            path="/signup"
            element={!user ? <Signup /> : <Navigate to="/" />}
          />

          {/* ✅ DASHBOARD (NO ROLE REDIRECT LOOP) */}
          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />

          {/* ✅ INSTRUCTOR PAGE */}
          <Route
            path="/instructor"
            element={
              user?.role === "instructor" ? (
                <InstructorDashboard />
              ) : (
                <Navigate to="/" />
              )
            }
          />

          {/* OTHER PAGES */}
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/player/:id" element={<Player />} />
          <Route path="/profile" element={<Profile />} />

          {/* ✅ CART (NO PROTECTED ROUTE LOOP) */}
          <Route
            path="/cart"
            element={user ? <Cart /> : <Navigate to="/login" />}
          />

          <Route path="/wishlist" element={<Wishlist />} />

          {/* ✅ FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}