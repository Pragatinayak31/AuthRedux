import React from "react";
import { Navigate, useNavigate } from "react-router";


const ProductCard = ({ elem }) => {

  const navigate = useNavigate()
  return (
    <div className="bg-white shadow-lg  overflow-hidden border border-gray-200 flex  p-6 md:p-8 gap-6 transition hover:shadow-2xl">
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
          src={elem.image }
          alt={elem.title}
          className="w-72 h-72 object-contain rounded-xl"
        />
      </div>

      <div className="md:w-1/2 space-y-3 text-gray-800">
        <h1 className="text-2xl font-bold text-gray-900">{elem.name}</h1>
        <h2 className="text-lg font-semibold text-gray-700">
          Title: {elem.title}
        </h2>
        <p className="text-xl font-bold text-green-600">₹{elem.price}</p>
        <p className="text-gray-600 leading-relaxed">
          {elem.description?.slice(0, 200) || "No description available."}
        </p>

        <div className="flex gap-4 mt-5">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition">
            Buy Now
          </button>
          <button onClick={()=>navigate(`/home/products/details/${elem.id}`)} className="bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-2 rounded-lg shadow-md transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
