import { createSlice } from "@reduxjs/toolkit";

const addSlice = createSlice({
  name: "addSlice",
  initialState: {
    cartCount: 0,
  },
  reducers: {
    addCart: (state, action) => {
      state.cartCount += action.payload;
    },

    removeCart: (state, action) => {
      state.cartCount > 0 ? (state.cartCount -= action.payload) : null;
    },

    clearCart: (state, action) => {
      state.cartCount = 0;
    },
  },
});

export const addAction = addSlice.actions;
export default addSlice.reducer;
