import React from "react";
import image from "../assets/shopping-removebg-preview.png";
import { Navigate, useNavigate } from "react-router";


const HomePage = () => {

  const navigate = useNavigate()
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1,499",
      img: "https://imgs.search.brave.com/5YaJ6BDMHqzeoASNcZ9y6PBYBXUkSpcU58npt2l1HyQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9oZWFkcGhvbmVz/LWRhcmstYmxhY2st/YmFja2dyb3VuZF82/ODc0Ny0xMDYuanBn/P3NlbXQ9YWlzX2h5/YnJpZCZ3PTc0MCZx/PTgw",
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
      img: "https://imgs.search.brave.com/bOsvATWuzcnXffBn_Mwm2sEARuRIPAk3HLv02GaEBQE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMubmlrZS5jb20v/YS9pbWFnZXMvdF93/ZWJfcHdfNTkyX3Yy/L2ZfYXV0by9kNGQz/ZmIwMC1mNDgyLTRi/Y2ItOWExNS0xZGJk/OTk4NTg0MDkvTklL/RStWT01FUk8rUExV/Uy5wbmc",
    },
  ];

  return (
    <div className="space-y-16 bg-gray-100 p-6 md:p-10">
      {/* 🏠 Hero Section */}
      <section className="relative bg-white rounded-3xl overflow-hidden shadow-md border border-gray-200">
        <div className="flex flex-col md:flex-row items-center justify-between p-10 md:p-16">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Discover the Latest in Fashion & Tech
            </h1>
            <p className="text-gray-600 text-lg">
              Shop top-quality products at unbeatable prices. Upgrade your
              lifestyle today!
            </p>
            <button className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-lg shadow-md transition">
              Shop Now
            </button>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <img
              src={image}
              alt="Shopping"
              className="rounded-2xl shadow-md w-80 md:w-[420px]"
            />
          </div>
        </div>
      </section>

      {/* 🛍️ Featured Products */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl border border-gray-200 transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="rounded-xl mb-4 h-72 w-full object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h3>
              <p className="text-gray-600 font-medium mt-2">{item.price}</p>
              <button onClick={()=>navigate(`/home/details/${item.id}`)} className="mt-4 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-black transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 💥 Call to Action */}
      <section className="bg-gray-900 text-white text-center py-16 rounded-3xl shadow-md">
        <h2 className="text-4xl font-bold mb-4">
          Get 30% Off on Your First Order!
        </h2>
        <p className="mb-6 text-gray-300 text-lg">
          Sign up today and unlock exclusive offers and discounts.
        </p>
        <button className="bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-gray-200 transition">
          Sign Up Now
        </button>
      </section>
    </div>
  );
};

export default HomePage;
