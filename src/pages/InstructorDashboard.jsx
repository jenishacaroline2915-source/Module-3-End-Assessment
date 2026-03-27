import { useContext, useEffect, useState } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function InstructorDashboard() {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== "instructor") {
    return <Navigate to="/" />;
  }

  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
    category: "Development"
  });

  const [editId, setEditId] = useState(null);


  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    const res = await API.get("/courses");
    setCourses(res.data);
    setFiltered(res.data);
    setLoading(false);
  };


  useEffect(() => {
    let data = [...courses];

    if (search) {
      data = data.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      data = data.filter((c) => c.category === category);
    }

    setFiltered(data);
  }, [search, category, courses]);


  const handleSubmit = async () => {
    if (!form.title || !form.price) {
      return alert("Title & Price required ⚠️");
    }

    if (editId) {
      await API.put(`/courses/${editId}`, form);
      alert("Course Updated ✅");
    } else {
      await API.post("/courses", {
        ...form,
        rating: 4.5,
        instructor: user.name,
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        lessons: ["Intro", "Content", "Project"]
      });
      alert("Course Added 🎉");
    }

    resetForm();
    fetchCourses();
  };

  const resetForm = () => {
    setForm({
      title: "",
      price: "",
      image: "",
      description: "",
      category: "Development"
    });
    setEditId(null);
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Delete this course?");
    if (!confirm) return;

    await API.delete(`/courses/${id}`);
    fetchCourses();
  };

  const handleEdit = (course) => {
    setForm(course);
    setEditId(course.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCourses = courses.length;

  return (
    <div className="p-4 md:p-6">

      <h1 className="text-3xl font-bold mb-6">
        Instructor Dashboard 🚀
      </h1>

      
      <div className="bg-purple-600 text-white p-4 rounded mb-6 w-fit">
        <p>Total Courses</p>
        <h2 className="text-xl font-bold">{totalCourses}</h2>
      </div>

    
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-6">
        <h2 className="text-lg font-bold mb-3">
          {editId ? "Edit Course ✏️" : "Add New Course ➕"}
        </h2>

        <div className="grid md:grid-cols-2 gap-3">

          <input
            placeholder="Course Title"
            className="border p-2 rounded"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            placeholder="Price"
            className="border p-2 rounded"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            placeholder="Image URL"
            className="border p-2 rounded"
            value={form.image}
            onChange={(e) =>
              setForm({ ...form, image: e.target.value })
            }
          />

          <select
            className="border p-2 rounded"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >
            <option>Development</option>
            <option>Design</option>
            <option>Business</option>
          </select>

          <textarea
            placeholder="Description"
            className="border p-2 rounded md:col-span-2"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

        </div>

       
        {form.image && (
          <img
            src={form.image}
            alt=""
            className="mt-3 h-32 rounded"
          />
        )}

        <div className="flex gap-3 mt-3">
          <button
            onClick={handleSubmit}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button
              onClick={resetForm}
              className="bg-gray-400 px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

    
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          placeholder="Search courses..."
          className="border p-2 rounded w-full md:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Development">Development</option>
          <option value="Design">Design</option>
          <option value="Business">Business</option>
        </select>
      </div>

      
      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p>No courses found 😢</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <h2 className="font-bold">{c.title}</h2>
                <p className="text-sm">₹{c.price}</p>
                <p className="text-xs text-gray-500">
                  {c.category}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(c)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(c.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}