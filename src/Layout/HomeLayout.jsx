import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { removeUser } from "../Features/AuthSlice";
import {  toast } from "react-toastify";


const HomeLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    dispatch(removeUser());
    navigate("/");
    toast.success("User log out sucessfully..")
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <nav className="w-64 bg-white shadow-lg flex flex-col  py-8 px-6 border-r border-gray-200">
        <div>
          <div className="text-3xl font-bold text-gray-800 tracking-wide mb-10 text-center">
            ShopEase
          </div>

          <div className="flex flex-col gap-6 text-lg font-medium"> 
            <NavLink
              className={({ isActive }) =>
                `transition duration-300 hover:text-black ${
                  isActive
                    ? "text-black border-l-4 border-black pl-3 font-semibold"
                    : "text-gray-500 pl-3"
                }`
              }
              to=""
              end
            >
              🏠 Home
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `transition duration-300 hover:text-black ${
                  isActive
                    ? "text-black border-l-4 border-black pl-3 font-semibold"
                    : "text-gray-500 pl-3"
                }`
              }
              to="/home/users"
            >
              👥 Users
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                `transition duration-300 hover:text-black ${
                  isActive
                    ? "text-black border-l-4 border-black pl-3 font-semibold"
                    : "text-gray-500 pl-3"
                }`
              }
              to="/home/products"
            >
              🛍️ Products
            </NavLink>
          </div>
        </div>

        <button
          onClick={logout}
          className="mt-10 bg-gray-800 text-white font-medium py-2 rounded-lg hover:bg-black transition duration-300 shadow-sm"
        >
          Logout
        </button>
      </nav>

      <main className="flex-1 bg-gray-50 ">
        <div className="bg-white shadow-md rounded-lg p-8 overflow-y-auto h-[100vh] border border-gray-200">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default HomeLayout;
