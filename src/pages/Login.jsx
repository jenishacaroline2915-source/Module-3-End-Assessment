import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!form.email || !form.password) {
      return setError("All fields required");
    }

    try {
      const success = await login(form.email, form.password); 

      if (!success) {
        return setError("Invalid credentials");
      }

      const user = JSON.parse(localStorage.getItem("user"));

    
      if (user.role === "instructor") {
        navigate("/instructor");
      } 
      else {
  navigate("/dashboard");}

    } catch (err) {
      setError("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900">

      <div className="flex justify-center items-center w-full">

        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6">Login</h2>

          {error && <p className="text-red-500 mb-2">{error}</p>}

          <input
            placeholder="Email"
            className="border p-2 mb-3 w-full rounded"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 mb-3 w-full rounded"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            onClick={handleLogin}
            className="bg-purple-600 text-white w-full py-3 rounded"
          >
            Login
          </button>

        </div>
      </div>
    </div>
  );
}