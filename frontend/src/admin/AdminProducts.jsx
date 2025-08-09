import React from "react";
import Slidebar from "./Slidebar";
import { Link } from "react-router-dom";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";

const AdminProducts = () => {
  return (
    <div className="flex mt-18">
      <Slidebar />
      <div className="flex-1 p-10 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Manage Products
        </h1>
        <Link to={"/admin/addProducts"}>
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800 transition">
            {" "}
            <FaPlus /> Add Products
          </button>
        </Link>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-5 ">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => (
            <div className="bg-white rounded-xl shadow-md p-4  transition">
              <img
                src="sdf"
                alt="product-img"
                className="w-full h-40 rounded-md object-cover mb-4 border"
              />
              <h3 className="text-xl font-semibold text-gray-700">
                Product Name
              </h3>
              <p className="text-sm text-gray-600">Category: Home</p>
              <p className="text-green-500 font-bold mt-1">₹99</p>
              <div className="flex flex-col sm:flex-row justify-between mt-4">
                <Link
                  to={"/admin/editProducts"}
                  className="flex items-center gap-2 text-blue-500 hover:text-blue-700"
                >
                  <FaEdit /> Edit
                </Link>
                <Link className="flex items-center gap-2 text-red-500 hover:text-red-700">
                  <FaTrash /> Delete
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
