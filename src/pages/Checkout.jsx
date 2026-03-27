export default function Checkout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">

    
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        <div className="text-5xl mb-4">
          🎉
        </div>

    
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">
          Payment Successful
        </h1>

    
        <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
          You are now enrolled in your course.
        </p>

     
        <div className="mt-6">
          <a
            href="/dashboard"
            className="block w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
          >
            Go to Dashboard
          </a>
        </div>

      </div>
    </div>
  );
}