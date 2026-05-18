import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:8081/api/products");
      console.log(response.data);
      return response.data; // Return the list of products
    } catch (error) {
      // Handle errors and return them
      return rejectWithValue(
        error.response ? error.response.data : "Network Error"
      );
    }
  }
);
const productSlice = createSlice({
  name: "product",
  initialState: {
    product: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.product = action.payload; // Populate products with API response
      console.log(state.product);
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Something went wrong!";
    });
  },
});
export default productSlice.reducer;
