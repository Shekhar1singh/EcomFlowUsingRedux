import { createSlice } from "@reduxjs/toolkit";
const dataApiSlice = createSlice({
  name: "dataApiSlice",
  initialState: {
    items: localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [],
  },
  reducers: {
    addApiItem: (state, action) => {
      // console.log(action.payload);
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    removeApiItem: (state, action) => {
      const cartData = state.items.filter(
        (Item) => Item.id != action.payload.id,
      );
      state.items = cartData;
      localStorage.setItem("cart", JSON.stringify(cartData));
    },

    clearAllApiItem: (state, action) => {
      state.items = [];
    },
  },
});

export const dataApiAction = dataApiSlice.actions;
export default dataApiSlice.reducer;
