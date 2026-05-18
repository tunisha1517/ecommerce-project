import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const [showOptions, setShowOptions] = useState(null);
  const cart = useSelector((store) => store.cart.selectedProducts);
  const userData = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="header">
      <div className="nav">
        <ul className="right-list">
          <li
            onMouseOver={() => setShowOptions("Men")}
            onMouseOut={() => setShowOptions(null)}
          >
            MEN
            {showOptions === "Men" && (
              <div className="options">
                <ul>
                  <Link to={`Clothing/${showOptions}`}>
                    <li>Clothing</li>
                  </Link>
                  <Link to={`Footwear/${showOptions}`}>
                    <li>Footwear</li>
                  </Link>

                  <Link to={`Accessories/${showOptions}`}>
                    <li>Accessories</li>
                  </Link>
                </ul>
              </div>
            )}
          </li>
          <li
            onMouseOver={() => setShowOptions("Women")}
            onMouseOut={() => setShowOptions(null)}
          >
            WOMEN
            {showOptions === "Women" && (
              <div className="options">
                <ul>
                  <ul>
                    <Link to={`Clothing/${showOptions}`}>
                      <li>Clothing</li>
                    </Link>
                    <Link to={`Footwear/${showOptions}`}>
                      <li>Footwear</li>
                    </Link>

                    <Link to={`Accessories/${showOptions}`}>
                      <li>Accessories</li>
                    </Link>
                  </ul>
                </ul>
              </div>
            )}
          </li>
          <li
            onMouseOver={() => setShowOptions("Kids")}
            onMouseOut={() => setShowOptions(null)}
          >
            KID
            {showOptions === "Kids" && (
              <div className="options">
                <ul>
                  <ul>
                    <Link to={`Clothing/${showOptions}`}>
                      <li>Clothing</li>
                    </Link>
                    <Link to={`Footwear/${showOptions}`}>
                      <li>Footwear</li>
                    </Link>

                    <Link to={`Accessories/${showOptions}`}>
                      <li>Accessories</li>
                    </Link>
                  </ul>
                </ul>
              </div>
            )}
          </li>
        </ul>
        {/* <div className="search">
          <input type="text" className="searchBox" />
          <button className="searchButton">search</button>
        </div> */}
        <ul className="left-list">
          <li
            onMouseOver={() => setShowOptions("Profile")}
            onMouseOut={() => setShowOptions(null)}
          >
            <li>
              <Link to={"/profile"}>PROFILE</Link>
            </li>
            {showOptions === "Profile" && (
              <div className="options">
                <ul>
                  <li>
                    Welcome
                    {localStorage.getItem("isLogin")
                      ? `,${userData[0].firstName}`
                      : ``}
                  </li>
                  <div></div>
                  <li>
                    <Link
                      to={
                        localStorage.getItem("isLogin") ? "/logout" : "/login"
                      }
                    >
                      {localStorage.getItem("isLogin") ? `Logout` : `Login`}
                    </Link>
                  </li>
                  <li>
                    <Link to={"/orders"}>Orders</Link>
                  </li>
                  <li>
                    <Link to="/wishlist">Wishlist</Link>
                  </li>
                </ul>
              </div>
            )}
          </li>
          <li>
            <Link to="/wishlist" className="wishlist">
              WISHLIST
            </Link>
          </li>
          <li>
            <Link to={"/cart"} className="cart">
              CART-{cart.length}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
