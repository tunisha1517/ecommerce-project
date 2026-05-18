import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async action for user registration (assuming registration is handled here)
export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:8081/api/users");
      console.log(response.data);
      return response.data; // Return the response data (e.g., user info after registration)
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : "Network Error"
      );
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: [], // Initialize as null (for a single user)
    loading: false,
    error: null,
  },
  // // reducers: {
  // //   addUserr: (state, action) => {
  // //     state.user.push(action.payload);
  // //   },
  // //   removeUser: (state) => {
  // //     state.user.length = 0; // Reset user details on logout
  // //   },
  // //   updateUser: (state, action) => {
  // //     state.user = { ...state.user, ...action.payload }; // Update user details
  // //   },
  // }
  extraReducers: (builder) => {
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload; // Store user data after successful registration
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || "Registration failed!";
    });
  },
});

export default userSlice.reducer;
