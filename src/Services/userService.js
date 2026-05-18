// api/userService.js
import axios from "axios";

export const registerUserAPI = async (userData) => {
  console.log(userData);

  const response = await axios.post(
    "http://localhost:8081/api/users/register",
    userData
  );
  return response.data;
};
