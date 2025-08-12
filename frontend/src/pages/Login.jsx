import React, { useState } from "react";
import { FaTimes, FaEyeSlash, FaEye } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [login, setLogin] = useState({ loginEmail: "", loginPass: "" });

  const handleForm = (e) => {
    e.preventDefault();
    console.log(login);
  };

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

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

        <h2 className="text-4xl font-bold mb-4 text-slate-900 ">Login</h2>

        <form action="" onSubmit={handleForm}>
          <label className="block text-sm text-gray-700 mb-3">Email</label>
          <input
            type="email"
            name="loginEmail"
            value={login.loginEmail}
            onChange={handleChange}
            placeholder="xyz@example.com"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <label className="block text-sm text-gray-700 mb-3">Password</label>
          <div className="relative">
            <input
              type={showPass ? "password" : "text"}
              name="loginPass"
              value={login.loginPass}
              onChange={handleChange}
              placeholder="password"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
            />
            <button
              type="button"
              className="absolute top-4 right-3 text-gray-500 hover:text-red-400"
              onClick={() => {
                setShowPass(!showPass);
              }}
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-700 text-white rounded py-2"
          >
            Login
          </button>
          <p className="text-sm text-gray-700 mt-3 text-center">
            Don't have an account{" "}
            <Link to={"/register"} className="text-blue-400 hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
