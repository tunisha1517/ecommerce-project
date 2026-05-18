import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Async action to fetch all orders from backend
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id);
      const response = await axios.get(
        `http://localhost:8081/api/orders/user/${id}`
      );
      console.log(response.data);

      return response.data; // Orders data
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch orders");
    }
  }
);

// ✅ Async action to add a new order
export const addOrder = createAsyncThunk(
  "orders/addOrder",
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:8081/api/orders/addO",
        orderData,
        { headers: { "Content-Type": "application/json" } }
      );
      return response.data; // Return added order
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to add order");
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    ordersData: [], // Store fetched orders
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Orders Cases
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.ordersData = action.payload; // Store orders in state
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch orders";
      })

      // Add Order Cases
      .addCase(addOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload); // Add new order to state
      })
      .addCase(addOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to add order";
      });
  },
});

export default orderSlice.reducer;
