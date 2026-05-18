import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UserLogout = () => {
  const navigate = useNavigate();
  const [logoutSuccess, setLogoutSuccess] = useState(false);

  useEffect(() => {
    // Remove user data
    localStorage.removeItem("user");
    localStorage.removeItem("isLogin");

    // Show logout success message for a few seconds
    setLogoutSuccess(true);

    // Redirect to home after 3 seconds
    setTimeout(() => {
      navigate("/");
    }, 3000);
  }, [navigate]);

  return (
    <div className="logout-container">
      {logoutSuccess && (
        <div className="logout-message">Logout Successful!</div>
      )}
    </div>
  );
};

export default UserLogout;
