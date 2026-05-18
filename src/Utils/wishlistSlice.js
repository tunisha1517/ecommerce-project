// import { createSlice } from "@reduxjs/toolkit";

// const wishlistSlice = createSlice({
//   name: "wishlist",
//   initialState: {
//     wishlist: [],
//   },
//   reducers: {
//     addWishlistProducts: (state, action) => {
//       state.wishlist.push(action.payload);
//     },
//     removeWishlistProducts: (state, action) => {
//       let id = action.payload;
//       state.wishlist.splice(id, 1);
//     },
//     clearWishlistProducts: (state) => {
//       state.wishlist.length = 0;
//     },
//   },
// });
// export const {
//   addWishlistProducts,
//   removeWishlistProducts,
//   clearWishlistProducts,
// } = wishlistSlice.actions;
// export default wishlistSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk to fetch wishlist from the backend
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `http://localhost:8081/api/user/${userId}`
      );
      console.log(response.data);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : "Network Error"
      );
    }
  }
);

// Async thunk to add product to wishlist
export const addProductToWishlist = createAsyncThunk(
  "wishlist/addProductToWishlist",
  async (data, { rejectWithValue }) => {
    try {
      console.log(data);

      const { user_Id, product_Id } = data;
      console.log("h" + user_Id);
      await axios.post("http://localhost:8081/api/wishlist/add", data);
      return { user_Id, product_Id }; // Send data back to reducer for state update
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : "Network Error"
      );
    }
  }
);

export const removeProductFromWishlist = createAsyncThunk(
  "wishlist/removeProductFromWishlist",
  async (Id, { rejectWithValue }) => {
    console.log("Removing wishlist item with ID:", Id);
    try {
      await axios.delete(`http://localhost:8081/api/userwishlist/${Id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return Id; // Send data back to reducer for state update
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      return rejectWithValue(
        error.response ? error.response.data : "Network Error"
      );
    }
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    wishlist: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearWishlist: (state) => {
      state.wishlist = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProductToWishlist.fulfilled, (state, action) => {
        state.wishlist.push({
          userId: action.payload.userId,
          productId: action.payload.productId,
        });
      })
      //updates the ui
      .addCase(removeProductFromWishlist.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
