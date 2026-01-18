import { configureStore } from "@reduxjs/toolkit";
import addSlice from "../redux/slice";
import addDataApiSlice from "../redux/data";

export const store = configureStore({
  reducer: {
    data: addSlice,
    dataApi: addDataApiSlice,
  },
});
