import { createSlice } from "@reduxjs/toolkit";

const ErrorSlice = createSlice({
  name: "error",
  initialState: {
    message: null,
  },
  reducers: {
    setError: (state, actions) => {
      state.message = actions.payload;  
    },
  },
});


export const {setError} = ErrorSlice.actions 

export default ErrorSlice.reducer;
