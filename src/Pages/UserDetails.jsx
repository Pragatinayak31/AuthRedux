import React from "react";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { axiosInstance } from "../config/axiosInstance";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  const fetchUserData = async () => {
    try {
      let res = await axiosInstance.get(`/users/${id}`);
      if (res) {
        setUsers(res.data);
      }
    } catch (error) {
      console.log("no users found ", error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [id]);
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl border border-gray-200 flex flex-col md:flex-row gap-8">
        {/* 🖼️ User Image */}
        <div className="md:w-1/3 flex justify-center items-center">
          <img
            src="https://via.placeholder.com/150"
            alt="User"
            className="w-40 h-40 rounded-full object-cover border-4 border-gray-300 shadow-md"
          />
        </div>

        {/* 👤 User Info */}
        <div className="md:w-2/3 space-y-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Full Name: <span className="font-normal">{users?.name?.firstname}</span>
          </h1>
          <h2 className="text-lg text-gray-700">
            Last Name: <span className="font-medium">{users?.name?.lastname}</span>
          </h2>
          <p className="text-gray-700 text-base">
            📞 Phone:{" "}
            <span className="text-gray-800 font-medium">{users.phone}</span>
          </p>
          <p className="text-gray-700 text-base">
            ✉️ Email:{" "}
            <span className="text-gray-800 font-medium">{users.email}</span>
          </p>
          <p className="text-gray-700 text-base">
            📮 Pincode:{" "}
            <span className="text-gray-800 font-medium">{users.pincode}</span>
          </p>
          <p className="text-gray-700 text-base">
            🏠 Address:{" "}
            <span className="text-gray-800 font-medium">
              {users?.address?.number}, {users?.address?.street},{" "}
              {users?.address?.city}, {users?.address?.zipcode}
            </span>
          </p>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => navigate("/home/users")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg shadow-md transition"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
