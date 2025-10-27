import React from "react";

function Contact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl shadow-md">
      <h1 className="text-4xl font-bold text-purple-700 mb-4">Contact Us 📞</h1>
      <p className="text-lg text-gray-700 mb-6 text-center max-w-md">
        Have any questions or feedback? We’d love to hear from you!
      </p>

      <div className="bg-white shadow-md rounded-xl p-6 w-80">
        <ul className="text-left space-y-2 text-gray-600">
          <li><strong>Email:</strong> support@example.com</li>
          <li><strong>Phone:</strong> +91 98765 43210</li>
          <li><strong>Address:</strong> 123 React Street, Developer City</li>
        </ul>
      </div>
    </div>
  );
}

export default Contact;
