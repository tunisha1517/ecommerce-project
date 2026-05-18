import axios from "axios";
export const addOrder = async (userData) => {
  try {
    console.log("Sending Order:", userData);
    const response = await axios({
      method: "post", // Explicitly set POST method
      url: "http://localhost:8081/api/orders/addO", // Ensure URL is correct
      data: userData, // Send JSON body
      headers: {
        "Content-Type": "application/json", // Ensure request type is JSON
      },
    });

    return response.data;
  } catch (error) {
    console.error(
      "Error adding to order:",
      error.response?.data || error.message
    );
    throw error;
  }
};
