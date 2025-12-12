import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../lib/axios";

// Thunk para obtener todas las propiedades
export const fetchProperties = createAsyncThunk(
  "properties/fetchProperties",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/properties");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error al obtener propiedades");
    }
  }
);

const propertiesSlice = createSlice({
  name: "properties",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Cuando comienza la petición
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Cuando la petición es exitosa
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      // Si ocurre un error
      .addCase(fetchProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default propertiesSlice.reducer;
