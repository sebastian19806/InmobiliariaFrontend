import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axios";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ name, email, password }) => {
    const res = await axios.post("/auth/register", { name, email, password });
    return res.data;
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }) => {
    const res = await axios.post("/auth/login", { email, password });
    return res.data;
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  await axios.post("/auth/logout");
  return null; // limpiamos usuario
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export default authSlice.reducer;
