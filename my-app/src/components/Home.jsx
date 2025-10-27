import React from "react";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl shadow-md">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to Our Website 🏠</h1>
      <p className="text-lg text-gray-700 max-w-xl text-center">
        This is the home page of our React app. We’re using <strong>React Router</strong> for
        navigation and <strong>Tailwind CSS</strong> for styling — making everything fast,
        responsive, and modern!
      </p>
    </div>
  );
}

export default Home;

