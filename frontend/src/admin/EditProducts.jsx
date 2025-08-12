import React from "react";
import Slidebar from "./Slidebar";
import { useNavigate } from "react-router-dom";

const EditProducts = () => {
  const navigate = useNavigate();
  return (
    <div className="flex mt-18">
      <Slidebar />
      <div className="flex-1 p-10 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Edit Product</h1>
        <button
          className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-400 transition"
          onClick={() => navigate("/admin/products")}
        >
          Back
        </button>
        <form
          className="bg-white rounded-xl shadow-md p-6 max-w-3xl mx-auto space-y-6"
          action=""
        >
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Product Name
          </label>
          <input
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
            type="text"
            placeholder="e.g laptop"
          />
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Price ₹
          </label>
          <input
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
            type="number"
            placeholder="e.g 999"
          />
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Action
          </label>
          <select
            name=""
            id=""
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          >
            <option value="">Select Option</option>
            <option value="">In Stock</option>
            <option value="">Out of Stock</option>
          </select>

          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Category
          </label>
          <select
            name=""
            id=""
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          >
            <option value="">Select Option</option>
            <option value="">Cafe</option>
            <option value="">Home</option>
            <option value="">Toys</option>
            <option value="">Electronic</option>
            <option value="">Mobile</option>
            <option value="">Fresh</option>
            <option value="">Beauty</option>
          </select>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="">
            Product Image
          </label>
          <input
            type="file"
            name=""
            id=""
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2"
          />
          <div>
            <button className="bg-purple-500 text-white px-6 py-2 rounded hover:bg-purple-700 transition">
              Edit Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProducts;
