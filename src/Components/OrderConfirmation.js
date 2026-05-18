import { addOrder } from "../Services/orderService";

// OrderConfirmation.js
const OrderConfirmation = () => {
  const orderDetails = JSON.parse(localStorage.getItem("orderDetails")) || {};
  addOrder(orderDetails);
  return (
    <div className="confirmation-container">
      <h2>Order Confirmed!</h2>
      <p>
        Thank you for your purchase. Your order has been placed successfully.
      </p>
    </div>
  );
};

export default OrderConfirmation;
