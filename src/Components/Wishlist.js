import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeProductFromWishlist,
  fetchWishlist,
} from "../Utils/wishlistSlice";
import { addTocart } from "../Services/cartService";

const Wishlist = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const dispatch = useDispatch();
  const wishlist_Products =
    useSelector((store) => store.wishlist_Products.wishlist) || [];
  useEffect(() => {
    dispatch(fetchWishlist(user[0].id));
  }, [dispatch]);

  console.log(wishlist_Products);

  const handleWishlist = (product) => {
    dispatch(removeProductFromWishlist(product.id));
  };
  const handleCart = (product) => {
    dispatch(addTocart(product.id));
  };

  return (
    <div className="wishlist-main-container">
      <h2>Your Wishlist</h2>
      {wishlist_Products && wishlist_Products.length > 0 ? (
        wishlist_Products.map((product) => (
          <div key={product.id} className="wishlist-item">
            <img
              src={
                Array.isArray(product.images)
                  ? product.product.images[0]
                  : product.product.images
              }
              alt={product.product.name}
              className="wishlist-item-image"
            />
            <div className="wishlist-item-details">
              <h3>{product.product.name}</h3>
              <p>Price: ${product.product.price}</p>
              <button
                className="remove-button"
                onClick={() => handleWishlist(product)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>Your wishlist is empty!</p>
      )}
    </div>
  );
};

export default Wishlist;
