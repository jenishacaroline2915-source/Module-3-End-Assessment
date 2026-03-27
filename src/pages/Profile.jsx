import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    setUser(storedUser);
  }, []);


  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const updatedUser = {
        ...user,
        image: reader.result,
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-6">

      {/* CARD */}
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md text-center">

        <h1 className="text-2xl font-bold mb-6">
          My Profile
        </h1>

      
        <div className="relative w-28 h-28 mx-auto mb-4">

          <img
            src={user?.image || "/images/avatar.png"}
            alt="profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-purple-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/images/avatar.png";
            }}
          />

         
          <label className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700">
            📷
            <input
              type="file"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

       
        <h2 className="text-xl font-semibold">
          {user?.name || "User Name"}
        </h2>

        <p className="text-gray-500 dark:text-gray-300">
          {user?.email || "user@email.com"}
        </p>


        <div className="mt-3">
          <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm">
            {user?.role || "Student"}
          </span>
        </div>

        
        <hr className="my-6 border-gray-300 dark:border-gray-600" />

    
        <div className="text-left space-y-3 text-sm">

          <div className="flex justify-between">
            <span className="text-gray-500">User ID</span>
            <span className="font-medium">
              {user?.id || "N/A"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Account Type</span>
            <span className="font-medium capitalize">
              {user?.role || "student"}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}