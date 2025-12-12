import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const res = await api.get("/cart");
  return res.data;
});

export const addToCart = createAsyncThunk("cart/add", async (productId) => {
  await api.post("/cart/add", { productId });
  return productId;
});

const slice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCart.fulfilled, (s, a) => {
      s.items = a.payload?.Products || [];
    });
  }
});

export default slice.reducer;
