import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });
  const [upiId, setUpiId] = useState("");

  const handlePaymentSelection = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();

    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    if (
      paymentMethod === "card" &&
      (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)
    ) {
      alert("Please fill in all card details.");
      return;
    }

    if (paymentMethod === "upi" && !upiId) {
      alert("Please enter your UPI ID.");
      return;
    }
    if (paymentMethod) {
      const orderDetails =
        JSON.parse(localStorage.getItem("orderDetails")) || {}; // Parse JSON or use default empty array
      orderDetails.paymentMethod = paymentMethod;

      localStorage.setItem("orderDetails", JSON.stringify(orderDetails)); // Save back to localStorage
    }
    navigate("/order-confirmation");
  };

  return (
    <div className="payment-container">
      <h2>Select Payment Method</h2>
      <form onSubmit={handleConfirmOrder} method="post">
        <label>
          <input
            type="radio"
            value="card"
            checked={paymentMethod === "card"}
            onChange={handlePaymentSelection}
          />
          Credit/Debit Card
        </label>
        <label>
          <input
            type="radio"
            value="paypal"
            checked={paymentMethod === "paypal"}
            onChange={handlePaymentSelection}
          />
          PayPal
        </label>
        <label>
          <input
            type="radio"
            value="upi"
            checked={paymentMethod === "upi"}
            onChange={handlePaymentSelection}
          />
          UPI (Google Pay, PhonePe, etc.)
        </label>

        {/* Conditional fields for payment details */}
        {paymentMethod === "card" && (
          <div className="card-details">
            <input
              type="text"
              placeholder="Card Number"
              maxLength="16"
              value={cardDetails.number}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, number: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Expiry Date (MM/YY)"
              value={cardDetails.expiry}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, expiry: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="CVV"
              maxLength="3"
              value={cardDetails.cvv}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, cvv: e.target.value })
              }
            />
          </div>
        )}

        {paymentMethod === "upi" && (
          <input
            type="text"
            placeholder="Enter UPI ID (example@upi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
        )}

        <button type="submit">Confirm Order</button>
      </form>
    </div>
  );
};

export default Payment;
