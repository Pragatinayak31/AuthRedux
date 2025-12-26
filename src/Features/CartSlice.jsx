import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "Cart",
  initialState: {
    items: JSON.parse(localStorage.getItem("items") || "[]"),
  },
  reducers: {
    addToCart: (state, action) => {
      let newItem = action.payload;
      state.items.push(newItem);
      localStorage.setItem("items", JSON.stringify(state.items));
    },
    removeCart: (state) => {
      state.items = [];
      localStorage.removeItem("items");
    },
  },
});

export const { addToCart , removeCart } = cartSlice.actions;
export default cartSlice.reducer;
