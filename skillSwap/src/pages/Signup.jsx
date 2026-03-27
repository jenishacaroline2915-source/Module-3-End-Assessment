import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "student"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 
  const handleSignup = async () => {
    setError("");
    setLoading(true);

    if (!form.name || !form.email || !form.password) {
      setError("All fields required");
      setLoading(false);
      return;
    }

    if (!form.email.includes("@")) {
      setError("Invalid email");
      setLoading(false);
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      await signup(form); 

      if (form.role === "instructor") {
        navigate("/instructor");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      console.error(err);
      setError("Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900">

    
      <div className="hidden md:flex w-1/2 bg-purple-600 text-white items-center justify-center">
        <h1 className="text-3xl font-bold px-10 text-center">
          Start Learning Today 🚀
        </h1>
      </div>

  
      <div className="flex justify-center items-center w-full md:w-1/2 p-6">

        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6 text-center">
            Create Account
          </h2>

          {error && (
            <p className="text-red-500 mb-3 text-center">
              {error}
            </p>
          )}

    
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border p-2 mb-3 w-full rounded"
          />

    
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2 mb-3 w-full rounded"
          />

        
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="border p-2 mb-3 w-full rounded"
          />

     
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="border p-2 mb-3 w-full rounded"
          />

     
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border p-2 w-full mb-4 rounded"
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>

       
          <button
            onClick={handleSignup}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 text-white w-full py-3 rounded transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

        </div>
      </div>
    </div>
  );
}