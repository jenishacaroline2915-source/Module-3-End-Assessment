import { createContext, useState, useEffect } from "react";
import API from "../services/api";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const data = localStorage.getItem("user");
    return data ? JSON.parse(data) : null;
  });

 
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);


  const signup = async (form) => {
    const newUser = {
      ...form,
      avatar: `https://i.pravatar.cc/150?u=${form.email}`
    };

    try {
      const res = await API.post("/users", newUser); 

      setUser(res.data);

      return res.data;

    } catch (err) {
      console.error("Signup error:", err);
      throw err;
    }
  };


  const login = async (email, password) => {
    try {
      const res = await API.get("/users");

      const found = res.data.find(
        (u) => u.email === email && u.password === password
      );

      if (found) {
        setUser(found);
        localStorage.setItem("user",JSON.stringify(found));
        return true;
      }

      return false;

    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };


  const logout = () => {
  setUser(null);
  localStorage.removeItem("user"); 
};
  return (
    <AuthContext.Provider value={{ user, signup, login, logout,setUser }}>
      {children}
    </AuthContext.Provider>
  );
};