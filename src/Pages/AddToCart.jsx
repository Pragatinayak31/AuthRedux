import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeCart } from "../Features/CartSlice";
import { toast } from "react-toastify";

const AddToCart = () => {
  const {items} = useSelector((state)=>state.cart)

  const dispatch = useDispatch()

  const removeItems = (data)=>{
    dispatch(removeCart(data));
    toast.success("Items remove sucessfully")
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="grid gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">{item.price}</p>
                </div>
              </div>
              <button onClick={()=> removeItems()} className="text-red-500 font-medium hover:underline">
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddToCart;
