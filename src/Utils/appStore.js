import { configureStore } from "@reduxjs/toolkit";
import cartSliceReducer from "../Utils/cartSlice";
import productSliceReducer from "../Utils/productSlice";
import wishlistSliceReducer from "../Utils/wishlistSlice";
import userDetailsReducer from "../Utils/userSlice";
import orderDetailsReducer from "../Utils/orderSlice";
const appStore = configureStore({
  reducer: {
    cart: cartSliceReducer,
    all_Product: productSliceReducer,
    wishlist_Products: wishlistSliceReducer,
    userDetails: userDetailsReducer,
    orders: orderDetailsReducer,
  },
});
export default appStore;
