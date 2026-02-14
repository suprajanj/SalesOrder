import { configureStore } from "@reduxjs/toolkit";
import salesOrderReducer from "./slices/salesOrderSlice";
import clientReducer from "./slices/clientSlice";
import itemReducer from "./slices/itemSlice";

export const store = configureStore({
  reducer: {
    salesOrder: salesOrderReducer,
    client: clientReducer,
    item: itemReducer,
  },
});

export default store;
