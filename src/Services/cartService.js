import axios from "axios";
export const addTocart = async (userData) => {
  try {
    const response = await axios.post(
      "http://localhost:8081/api/cart/add",
      userData
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error adding to cart:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const removecartProduct = async (userId) => {
  try {
    console.log("Removing product for user:", userId);

    const response = await axios.post(
      "http://localhost:8081/api/cart/remove",
      { userId: Number(userId) }, // Send userId as a JSON object
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Error removing product from cart:",
      error.response?.data || error.message
    );
    throw error;
  }
};
