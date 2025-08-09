import React from "react";

const Contact = () => {
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-xl ">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Query Form
      </h2>
      <form action="">
        <label className="block text-gray-700 font-medium mb-1" htmlFor="">
          Your Name
        </label>
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          type="text"
          placeholder="e.g abc xyz"
        />
        git branch -M main
        <label className="block text-gray-700 font-medium mb-1" htmlFor="">
          Your Email
        </label>
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          type="email"
          placeholder="e.g abc@gmail.com"
        />
        <label className="block text-gray-700 font-medium mb-1" htmlFor="">
          Your Query
        </label>
        <textarea
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          type="email"
          placeholder="your query"
        />
        <button className="bg-green-700 text-white px-4 py-2 rounded mt-4 w-full hover:bg-green-800 transition">
          Submit Query
        </button>
      </form>
    </div>
  );
};

export default Contact;
