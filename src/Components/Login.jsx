import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router";
import {  toast } from "react-toastify";



const Login = ({ setToggle }) => {
  const navigate = useNavigate()
  const { register, handleSubmit, reset } = useForm();

  const formHandler = (data) => {
    const storeData = JSON.parse(localStorage.getItem("user"));

    if(!storeData){
      toast.error("Something went wrong...")
      return;
    }

    let {password , username} = storeData;

    if (username === data.username && password === data.password) {
      localStorage.setItem("loguser", JSON.stringify(data));
      navigate("/home")
      toast.success("User log in successfully...")
      reset();

    }
    else{
      alert("User is not register... please register")
    }

    <Navigate to={"/"}/>
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
      <form
        onSubmit={handleSubmit(formHandler)}
        className="bg-white shadow-2xl rounded-2xl p-10 w-96 border border-gray-100"
      >
        <h1 className="text-3xl font-semibold text-center text-indigo-700 mb-6">
          Login Here
        </h1>

        <div className="h-[2px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6 rounded-full"></div>

        <div className="flex flex-col gap-4">
          <input
            {...register("username", { required: true })}
            type="text"
            placeholder="Username"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200"
          />

          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200"
          />

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition duration-300 shadow-md"
          >
            Login
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don’t have an account?{" "}
            <span
              className="text-indigo-600 hover:underline cursor-pointer font-medium"
              onClick={() => setToggle(true)}
            >
              Register here...
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
