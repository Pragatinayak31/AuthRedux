import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../Layout/AuthLayout"
import ProtectRoute from "../Components/ProtectRoute";
import HomeLayout from "../Layout/HomeLayout";
import HomePage from "../Pages/HomePage";
import UserPage from "../Pages/UserPage";
import ProductPage from "../Pages/ProductPage";
import HomeDetails from "../Pages/HomeDetails";
import ProductDetails from "../Pages/ProductDetails";
import UserDetails from "../Pages/UserDetails";
import AddToCart from "../Pages/AddToCart";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
    },
    {
      path: "/home",
      element: <ProtectRoute />,
      children: [
        {
          path: "",
          element: <HomeLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            {
              path: "users",
              element: <UserPage />,
            },
            {
              path: "products",
              element: <ProductPage />,
            },
            {
              path:"details/:id",
              element:<HomeDetails/>
            },
            {
              path:"products/details/:id",
              element:<ProductDetails/>,
              
            },
            {
              path:"users/details/:id",
              element:<UserDetails/>
            },
            {
              path:"products/cart/:id",
              element:<AddToCart/> 
            }
           
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
