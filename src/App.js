import logo from "./logo.svg";
import "./App.css";
import "./index.css";
import Header from "./Components/Header";
import Home from "./Components/Home";
import { Outlet } from "react-router-dom";
import ProductList from "./Components/ProductsList";
import { createBrowserRouter } from "react-router-dom";
import ProductDetails from "./Components/ProductDetails";
import FilterProducts from "./Components/FilterProducts";
import { Provider, useSelector } from "react-redux";
import appStore from "./Utils/appStore";
import Cart from "./Components/Cart";
import UserLogin from "./Components/UserLogin";
import Wishlist from "./Components/Wishlist";
import UserRegister from "./Components/UserRegister";
import Shimmer from "./Components/Shimmer";
import UserLogout from "./Components/UserLogout";
import Profile from "./Components/Profile";
import SelectAddress from "./Components/SelectAddress";
import Payment from "./Components/Payment";
import OrderConfirmation from "./Components/OrderConfirmation";
import Orders from "./Components/Order";
import Addresses from "./Components/Addresses";

const App = () => {
  return (
    <Provider store={appStore}>
      <div>
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};
export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/:category/:target_audience", element: <ProductList /> },

      {
        path: "/product/:productsId",
        element: <ProductDetails />,
      },
      { path: "/filters", element: <FilterProducts /> },
      { path: "/addresses", element: <Addresses /> },
      { path: "/payment", element: <Payment /> },
      { path: "/order-confirmation", element: <OrderConfirmation /> },
      { path: "/selectaddress", element: <SelectAddress /> },
      { path: "/profile", element: <Profile /> },
      { path: "/logout", element: <UserLogout /> },
      { path: "/cart", element: <Cart /> },
      { path: "/login", element: <UserLogin /> },
      { path: "/wishlist", element: <Wishlist /> },
      { path: "/register", element: <UserRegister /> },
      { path: "/orders", element: <Orders /> },
      { path: "/", element: <Home /> }, // Keep the generic route last
    ],
  },
]);
export default App;
