// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "./context/AuthContext";
// import { Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import CourseDetails from "./pages/CourseDetails";
// import Cart from "./pages/Cart";
// import ProtectedRoute from "./components/ProtectedRoute";
// import Wishlist from "./pages/Wishlist";
// import Player from "./pages/Player";
// import Profile from "./pages/Profile";
// import InstructorDashboard from "./pages/InstructorDashboard";
// export default function App() {
//   const { user } = useContext(AuthContext);
//   return (
//     <div className="bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen">
//       <BrowserRouter>
//         <Navbar />

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/course/:id" element={<CourseDetails />} />
//           <Route path="/cart" element={<Cart />} />
//          <Route path="/profile" element={<Profile />} />
//          <Route path="/player/:id" element={<Player />} /> <Route path="/wishlist" element={<Wishlist />} />
       

// <Route
//   path="/dashboard"
//   element={
//     user ? (
//       user.role === "instructor" ? (
//         <Navigate to="/instructor" />
//       ) : (
//         <Dashboard />
//       )
//     ) : (
//       <Navigate to="/login" />
//     )
//   }
// />

// <Route
//   path="/instructor"
//   element={
//     user ? (
//       user.role === "instructor" ? (
//         <InstructorDashboard />
//       ) : (
//         <Navigate to="/instructor" />
//       )
//     ) : (
//       <Navigate to="/login" />
//     )
//   }
// />
// <Route
//   path="/cart"
//   element={
//     <ProtectedRoute>
//       <Cart />
//     </ProtectedRoute>}/>
//         </Routes>

//         <Footer />
//       </BrowserRouter>
   
//     </div>
    
//   );
  
// }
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
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const { user } = useContext(AuthContext);

  
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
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
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

       
          <Route
            path="/dashboard"
            element={
              user ? (
                user.role === "instructor" ? (
                  <Navigate to="/instructor" />
                ) : (
                  <Dashboard />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/instructor"
            element={
              user ? (
                user.role === "instructor" ? (
                  <InstructorDashboard />
                ) : (
                  <Navigate to="/" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/player/:id" element={<Player />} />
          <Route path="/profile" element={<Profile />} />

       
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
}