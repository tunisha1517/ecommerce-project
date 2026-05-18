import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { registerUser } from "../Utils/userSlice";

const UserLogin = () => {
  const [isLogin, setIsLogin] = useState(false); // Track login state
  const [username, setUsername] = useState(""); // Track username input
  const [password, setPassword] = useState(""); // Track password input
  const [error, setError] = useState(""); // For form validation error messages
  const navigate = useNavigate();
  // Handle form submission
  const dispatch = useDispatch();
  const users = useSelector((store) => store.userDetails.user);
  console.log(users);
  useEffect(() => {
    dispatch(registerUser()); // Fetch users on component mount
  }, [dispatch]);
  const handleLogin = (event) => {
    event.preventDefault();

    if (username === "" || password === "") {
      setError("Username and Password are required!"); // Validation error
    } else {
      if (
        users.find((user) => user.username === username) &&
        users.find((user) => user.password === password)
      ) {
        navigate("/");
        localStorage.setItem("user", JSON.stringify(users));
        localStorage.setItem("isLogin", true);
      } else setError("User doesnt exist");

      // setIsLogin(true); // Set login state to true
    }
  };

  // Handle logout

  return (
    <div className="login-container">
      {!isLogin ? (
        <div>
          <h1>Login</h1>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>
                Username:
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Password:
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="btn btn-login">
              Login
            </button>
          </form>
        </div>
      ) : (
        <div>
          <h1>Welcome, {username}!</h1>
          {/* <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button> */}
        </div>
      )}
    </div>
  );
};

export default UserLogin;
