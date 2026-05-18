import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../Utils/orderSlice";
import { fetchProducts } from "../Utils/productSlice";

const Orders = () => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user")) || {}; // Ensure user exists

  useEffect(() => {
    if (user[0].id) {
      dispatch(fetchOrders(user[0].id)); // Fetch orders only if user exists
    }
    dispatch(fetchProducts());
  }, [dispatch, user[0].id]); // Ensure useEffect updates when user changes
  const {
    orders = [],
    loading,
    error,
  } = useSelector((store) => ({
    orders: store.orders.ordersData || [], // Ensure orders is an array
    loading: store.orders?.loading || false, // Add loading state
    error: store.orders?.error || null, // Handle errors
  }));

  console.log("Orders:", orders, loading, error);
  const { product, load } = useSelector((store) => store.all_Product);
  console.log(product);

  // Helper function to get product details
  const getProductDetails = (productId) => {
    return product.find((product) => product.id === productId);
  };

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p>Error loading orders: {error}</p>;

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>
      {Array.isArray(orders) && orders.length > 0 ? ( // Check if orders is an array
        <div className="orders-list">
          {orders.map((order, index) => (
            <div key={index} className="order-card">
              <h3 className="order-id">Order ID: {order?.id}</h3>
              <p className="order-date">
                📅 Date:{" "}
                {order?.orderDate[2] +
                  "/" +
                  order?.orderDate[1] +
                  "/" +
                  order?.orderDate[0]}
              </p>
              <p className="order-status">
                🏷️ Status:{" "}
                <span
                  className={`status ${
                    order?.status === "Delivered"
                      ? "delivered"
                      : order?.status === "Shipped"
                      ? "shipped"
                      : "pending"
                  }`}
                >
                  {order?.status}
                </span>
              </p>
              <div className="order-items">
                <h4 className="items-title">📦 Items:</h4>
                <ul>
                  {Array.isArray(order?.cartItems) ? (
                    order.cartItems.map((item, idx) => {
                      const product = getProductDetails(item?.productId);
                      return product ? (
                        <li key={idx} className="order-item">
                          {product?.name} - ₹{product?.price}
                        </li>
                      ) : (
                        <li key={idx} className="order-item">
                          Product not found
                        </li>
                      );
                    })
                  ) : (
                    <li>No items available</li>
                  )}
                </ul>
              </div>
              <p className="order-total">💰 Total: ₹{order?.totalAmount}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-orders">You have no orders yet.</p>
      )}
    </div>
  );
};

export default Orders;
