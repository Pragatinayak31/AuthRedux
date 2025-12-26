import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../Features/AuthSlice";
import {  toast } from "react-toastify";
import { Navigate, useNavigate } from "react-router";



const Register = ({ setToggle }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const { register, handleSubmit, reset } = useForm();

  const formHandler = (data) => {
    dispatch(addUser(data));
    navigate("/")
    toast.success("User Register successfully...")
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-200">
      <form
        onSubmit={handleSubmit(formHandler)}
        className="bg-white shadow-2xl rounded-2xl p-10 w-96 border border-gray-100"
      >
        <h1 className="text-3xl font-semibold text-center text-blue-700 mb-6">
          Register Here
        </h1>

        <div className="h-[2px] bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mb-6 rounded-full"></div>

        <div className="flex flex-col gap-4">
          <input
            {...register("name", { required: true })}
            type="text"
            placeholder="Enter Your Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          />

          <input
            {...register("username", { required: true })}
            type="text"
            placeholder="Username"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          />

          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition duration-300 shadow-md"
          >
            Register
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{" "}
            <span
              onClick={() => setToggle(false)}
              className="text-blue-600 hover:underline cursor-pointer font-medium"
            >
              Login here
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
