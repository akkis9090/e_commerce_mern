import React, { forwardRef, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  // const [fname, setFname] = useState("");
  // const [email, setEmail] = useState("");
  // const [pass, setPass] = useState();
  const [form, setForm] = useState({ fname: "", email: "", pass: "" });

  const handleForm = (e) => {
    e.preventDefault();
    fetch("/api/regdata", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => {
        return res.json();
      })
      .then((result) => {
        console.log(result);
      });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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

        <h2 className="text-4xl font-bold mb-4 text-slate-900 ">Register</h2>

        <form action="" onSubmit={handleForm}>
          <label className="block text-sm text-gray-700 mb-3">Full Name</label>
          <input
            type="text"
            name="fname"
            value={form.fname}
            onChange={handleChange}
            id=""
            placeholder="xyz"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <label className="block text-sm text-gray-700 mb-3">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            id=""
            placeholder="xyz@example.com"
            className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <label className="block text-sm text-gray-700 mb-3">Password</label>
          <input
            type="password"
            name="pass"
            value={form.pass}
            onChange={handleChange}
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
