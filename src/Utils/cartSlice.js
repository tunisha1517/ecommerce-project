// import { createSlice } from "@reduxjs/toolkit";
// import axios from "axios";
// //returns an object

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: {
//     selectedProducts: [],
//   },
//   reducers: {
//     //actions      reducer function
//     addProducts: (state, action) => {
//       state.selectedProducts.push(action.payload);
//     },
//     removeProducts: (state, action) => {
//       const productID = action.payload;
//       state.selectedProducts.splice(productID, 1);
//       console.log(state.selectedProducts);
//     },
//     clearProducts: (state) => {
//       state.selectedProducts.length = 0;
//     },
//     changeQuantity: (state, action) => {
//       const { productId, newQuantity, source } = action.payload;
//       console.log(productId);
//       const productIndex = state.selectedProducts.findIndex(
//         (product) => product.id === productId
//       );
//       console.log(productIndex);
//       if (productIndex !== -1 && source === "productDetails") {
//         state.selectedProducts[productIndex].initialQuantity += 1;
//       } else {
//         state.selectedProducts[productIndex].initialQuantity = newQuantity;
//       }
//     },
//   },
// });
// export const { addProducts, removeProducts, clearProducts, changeQuantity } =
//   cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Corrected name for fetching cart products
export const fetchCartProducts = createAsyncThunk(
  "cart/fetchCartProducts",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`http://localhost:8081/api/cart/${id}`);
      return response.data; // Return the cart items
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch cart products"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    selectedProducts: [], // Initialize as an empty array
    loading: false,
    error: null,
  },
  reducers: {
    removeProducts: (state, action) => {
      // ✅ Remove a product by filtering it out
      state.selectedProducts = state.selectedProducts.filter(
        (product) => product.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCartProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCartProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedProducts = action.payload; // ✅ Store cart products
    });
    builder.addCase(fetchCartProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Failed to fetch cart!";
    });
  },
});

// ✅ Export actions
export const { removeProducts } = cartSlice.actions;

// ✅ Export reducer
export default cartSlice.reducer;
