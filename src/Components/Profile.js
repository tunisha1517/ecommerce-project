import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (!userData) {
      navigate("/login");
    } else {
      setUser(userData[0]); // Assuming the user data is in an array
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isLogin");
    navigate("/logout");
  };

  return (
    <div className="profile-container">
      {/* Sidebar Menu */}
      <div className="sidebar">
        <h2 className="sidebar-title">Account</h2>
        <ul className="sidebar-menu">
          <li className="active-menu-item">Overview</li>
          <li>
            <Link to="/orders" className="menu-item">
              Orders & Returns
            </Link>
          </li>

          <li>
            <Link to="/profile" className="menu-item">
              Profile
            </Link>
          </li>

          <li>
            <Link to="/addresses" className="menu-item">
              Addresses
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="profile-content">
        <h2 className="profile-title">My Profile</h2>
        {user ? (
          <div className="profile-card">
            {/* Personal Info */}
            <h3 className="section-title">👤 Personal Information</h3>
            <p className="info-text">
              <strong>Name:</strong> {user.firstName} {user.lastName}
            </p>
            <p className="info-text">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="info-text">
              <strong>Phone:</strong> {user.phoneNumber}
            </p>

            {/* Orders Section */}
            <div className="section">
              <h3 className="section-title">📦 Orders & Returns</h3>
              <Link to="/orders" className="view-link">
                View All Orders
              </Link>
            </div>

            {/* Wishlist Section */}
            <div className="section">
              <h3 className="section-title">❤️ My Wishlist</h3>
              {user.wishlist && user.wishlist.length > 0 ? (
                <ul className="wishlist-list">
                  {user.wishlist.slice(0, 3).map((item, index) => (
                    <li key={index} className="wishlist-item">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="info-text">No items in your wishlist.</p>
              )}
              <Link to="/wishlist" className="view-link">
                View Wishlist
              </Link>
            </div>

            {/* Logout Button */}
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <p className="loading-text">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
