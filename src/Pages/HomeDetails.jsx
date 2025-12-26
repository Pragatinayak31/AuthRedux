import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

const HomeDetails = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1,499",
      img: "https://imgs.search.brave.com/5YaJ6BDMHqzeoASNcZ9y6PBYBXUkSpcU58npt2l1HyQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcuZnJlZXBpay5jb20vcHJlbWl1bS1waG90by9oZWFkcGhvbmVzLWRhcmstYmxhY2stYmFja2dyb3VuZF82ODc0Ny0xMDYuanBnP3NlbXQ9YWlzX2h5YnJpZCZ3PTc0MCZxPTgw",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2,999",
      img: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹3,499",
      img: "https://imgs.search.brave.com/bOsvATWuzcnXffBn_Mwm2sEARuRIPAk3HLv02GaEBQE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0aWMubmlrZS5jb20vYS9pbWFnZXMvdF93ZWJfcHdfNTkyX3YyL2ZfYXV0by9kNGQzZmIwMC1mNDgyLTRiY2ItOWExNS0xZGJkOTk4NTg0MDkvTklLRSslVk9NRVJPK1BMVVMucG5n",
    },
  ];

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const selectedProduct = products.find(
      (item) => item.id === Number(id)
    );
    setProduct(selectedProduct);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 text-lg">
        Product not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-4xl border border-gray-200 flex flex-col md:flex-row gap-8">
        {/* 🖼️ Product Image */}
        <div className="md:w-1/2 flex justify-center items-center">
          <img
            src={product.img}
            alt={product.name}
            className="rounded-xl shadow-md object-contain w-80 h-80 bg-white"
          />
        </div>

        {/* 📄 Product Info */}
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed">
            Premium quality product perfect for daily use.
          </p>
          <div className="text-2xl font-semibold text-gray-800">
            {product.price}
          </div>

          <div className="flex gap-3 mt-5">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-black transition">
              Add to Cart
            </button>
            <button
              onClick={() => navigate("/home")}
              className="border border-gray-400 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDetails;
