import axios from "axios";
export const addProductToWishlist = async (userData) => {
  try {
    console.log(userData);

    const response = await axios.post(
      "http://localhost:8081/api/wishlist",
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
