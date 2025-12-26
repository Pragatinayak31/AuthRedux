import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/AuthSlice";
import cartReducer from "../Features/CartSlice";
import errorReducer from "../Features/ErrorSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    error: errorReducer,
  },
});
