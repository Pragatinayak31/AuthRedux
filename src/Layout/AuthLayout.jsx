import React, { useState } from "react";
import Login from "../Components/Login";
import Register from "../Components/Register";

const AuthLayout = () => {

  const [toggle, setToggle] = useState(false);

  return <div className="h-screen w-full">

    {toggle ? <Register setToggle={setToggle}/>: <Login setToggle={setToggle}/>}

  </div>;
};

export default AuthLayout;
