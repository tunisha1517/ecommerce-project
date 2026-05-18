import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SelectAddress = () => {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/addresses/user/" + user[0].id) // Replace with actual API endpoint
      .then((response) => setAddresses(response.data))
      .catch((error) => console.error("Error fetching addresses:", error));
  }, []);

  const handleAddressSelection = (addressId) => {
    const orderDetails = JSON.parse(localStorage.getItem("orderDetails")) || {}; // Parse JSON or use default empty array

    orderDetails.address = addressId;

    localStorage.setItem("orderDetails", JSON.stringify(orderDetails)); // Save back to localStorage

    navigate("/payment", { state: { selectedAddress: addressId } }); // Pass selected address
  };
  console.log(addresses);

  return (
    <div className="selectAddress-container">
      <h2>Select Your Address</h2>
      <ul>
        {addresses ? (
          addresses.map((address) => (
            <li key={address.id} className="address-item">
              <p>
                {address.fullName}, {address.streetAddress}, {address.city},{" "}
                {address.state}, {address.country}, {address.postalCode}
              </p>
              <button
                className="button"
                onClick={() => handleAddressSelection(address.id)}
              >
                Select
              </button>
            </li>
          ))
        ) : (
          <button>Add Address</button>
        )}
      </ul>
    </div>
  );
};

export default SelectAddress;
