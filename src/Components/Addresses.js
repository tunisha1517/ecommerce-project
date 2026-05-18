import React, { useEffect, useState } from "react";
import axios from "axios";

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    // Load addresses from localStorage

    const fetchAddresses = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8081/api/addresses/user/${user[0]?.id}`
        );
        setAddresses(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    if (user[0]?.id) {
      fetchAddresses();
    }
  }, [user]);

  const handleAddAddress = async () => {
    const newAddress = prompt("Enter new address:");
    if (newAddress) {
      try {
        const response = await axios.post(
          `http://localhost:8080/api/addresses`,
          {
            userId: user[0]?.id,
            address: newAddress,
          }
        );

        setAddresses([...addresses, response.data]);
      } catch (err) {
        setError(err.message);
      }
    }
  };
  const handleDeleteAddress = (index) => {
    const updatedAddresses = addresses.filter((_, i) => i !== index);
    setAddresses(updatedAddresses);
    updateUserData(updatedAddresses);
  };

  const updateUserData = (updatedAddresses) => {
    const userData = JSON.parse(localStorage.getItem("user")) || [];
    if (userData[0]) {
      userData[0].addresses = updatedAddresses;
      localStorage.setItem("user", JSON.stringify(userData));
    }
  };

  return (
    <div className="addresses-container">
      <h2 className="addresses-title">My Addresses</h2>
      {addresses.length > 0 ? (
        <ul className="address-list">
          {addresses.map((address, index) => (
            <li key={index} className="address-item">
              <p>
                <strong>Full Name:</strong> {address.fullName}
              </p>
              <p>
                <strong>Phone Number:</strong> {address.phoneNumber}
              </p>
              <p>
                <strong>Street Address:</strong> {address.streetAddress}
              </p>
              <p>
                <strong>City:</strong> {address.city}
              </p>
              <p>
                <strong>State:</strong> {address.state}
              </p>
              <p>
                <strong>Postal Code:</strong> {address.postalCode}
              </p>
              <p>
                <strong>Country:</strong> {address.country}
              </p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(address.createdAt).toLocaleDateString("en-IN")}
              </p>
              <p>
                <strong>Updated At:</strong>{" "}
                {new Date(address.updatedAt).toLocaleDateString("en-IN")}
              </p>
              <p>
                <strong>Default:</strong>{" "}
                {address.default ? (
                  <span className="default-label">✅ Yes</span>
                ) : (
                  <span className="not-default-label">❌ No</span>
                )}
              </p>

              <button
                className="delete-button"
                onClick={() => handleDeleteAddress(address.id)} // Use `address.id` for backend deletion
              >
                ❌ Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No addresses available.</p>
      )}

      <button className="add-button" onClick={handleAddAddress}>
        ➕ Add Address
      </button>
    </div>
  );
};

export default Addresses;
