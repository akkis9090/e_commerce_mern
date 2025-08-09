import React from "react";
import { FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg relative mx-4">
        <button
          onClick={() => {
            navigate("/");
          }}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-xl"
        >
          <FaTimes />
        </button>

        <h2 className="text-4xl font-bold mb-4 text-slate-900 ">Register</h2>
        <form action="">
          <label className="block text-sm text-gray-700 mb-3">Full Name</label>
          <input
            type="text"
            name=""
            id=""
            placeholder="xyz"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <label className="block text-sm text-gray-700 mb-3">Email</label>
          <input
            type="email"
            name=""
            id=""
            placeholder="xyz@example.com"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <label className="block text-sm text-gray-700 mb-3">Password</label>
          <input
            type="password"
            name=""
            id=""
            placeholder="password"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-700 text-white rounded py-2"
          >
            Register
          </button>
          <p className="text-sm text-gray-700 mt-3 text-center">
            Already have an account{" "}
            <Link to={"/login"} className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
