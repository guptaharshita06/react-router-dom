import React from "react";

function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl shadow-md">
      <h1 className="text-4xl font-bold text-green-700 mb-4">About Us 📘</h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center">
        We are passionate developers who love creating web apps using <strong>React</strong> and
        <strong> modern UI frameworks</strong>. Our goal is to help others learn how to build
        powerful, beautiful, and scalable applications.
      </p>
    </div>
  );
}

export default About;

