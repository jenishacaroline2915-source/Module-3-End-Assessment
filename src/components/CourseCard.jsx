import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-2xl transition duration-300 hover:scale-105">
      
      <div className="relative">
        <img
          src={course.image}
          className="h-44 w-full object-cover"
        />
        <span className="absolute top-2 left-2 bg-yellow-400 text-xs px-2 py-1 rounded font-semibold">
          Bestseller
        </span>
      </div>

      <div className="p-4">

  
        <h2 className="font-semibold text-lg leading-tight line-clamp-2">
          {course.title}
        </h2>

   
        <div className="flex items-center mt-2 gap-2">
          <img
            src="https://i.pravatar.cc/30"
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {course.instructor}
          </span>
        </div>

   
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {course.description}
        </p>

   
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-500 font-bold">
            {course.rating}
          </span>
          <span className="text-yellow-500">★★★★★</span>
          <span className="text-gray-500 text-sm">(1200)</span>
        </div>

    
        <div className="mt-2">
          <span className="font-bold text-lg">
            ₹{course.price}
          </span>
          <span className="text-gray-400 line-through ml-2">
            ₹1999
          </span>
        </div>

      
        <Link
          to={`/course/${course.id}`}
          className="block text-center mt-3 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded"
        >
          View Course
        </Link>

      </div>
    </div>
  );
}