import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    setUser(storedUser);
  }, []);

  // ✅ Convert image to base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const updatedUser = {
        ...user,
        image: reader.result, // ✅ base64 stored
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto text-center">

      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      {/* ✅ SAFE IMAGE */}
      <img
        src={
          user?.image && !user.image.startsWith("blob:")
            ? user.image
            : "https://via.placeholder.com/150"
        }
        alt="profile"
        className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
      />

      <input type="file" onChange={handleImageUpload} />

      <h2 className="text-lg font-semibold mt-4">
        {user?.name || "User Name"}
      </h2>

      <p className="text-gray-500">
        {user?.email || "user@email.com"}
      </p>

    </div>
  );
}