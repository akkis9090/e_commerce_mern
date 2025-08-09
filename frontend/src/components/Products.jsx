import React from "react";
import Sym from "../assets/laptop.jpg";

const Products = () => {
  return (
    <section className="py-10 px-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-600 mb-6">
        Treading Products
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-7">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div className="bg-white shadow rounded-lg p-4 hover:shadow-xl transition">
            <img
              src={Sym}
              alt="product-img"
              className="w-full h-32 object-contain rounded"
            />
            <h3 className="mt-2 font-medium text-gray-700">
              Fresh Item {item}{" "}
            </h3>
            <p className="text-green-900 font-bold">₹99</p>
            <button className="w-full mt-2 bg-green-500 text-white rounded hover:bg-green-600 py-1">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
