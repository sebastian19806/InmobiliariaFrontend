import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import propertiesReducer from "./slices/propertiesSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    properties: propertiesReducer,
  },
});

export default store;
