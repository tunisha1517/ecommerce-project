import { useDispatch, useSelector } from "react-redux";
import {
  changeQuantity,
  fetchCartProducts,
  removeProducts,
} from "../Utils/cartSlice";
import { useEffect } from "react";
import { removecartProduct } from "../Services/cartService";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cartDetails = useSelector((store) => store.cart.selectedProducts);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    dispatch(fetchCartProducts(user[0].id));
  }, [dispatch, cartDetails]);

  const handleRemoveItems = async (productId) => {
    try {
      await removecartProduct(productId);
      dispatch(removeProducts(productId));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handlePlaceOrder = () => {
    const orderDetails = {
      userId: user[0].id,
      address: null,
      totalAmount: cartDetails.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
      paymentMethod: null, // Default Payment Mode, Can be updated later
      cartItems: cartDetails.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.product.price,
      })),
    };
    localStorage.setItem("orderDetails", JSON.stringify(orderDetails));

    navigate("/selectaddress", {});
  };

  const totalPrice = cartDetails.reduce(
    (total, cartDetail) =>
      total + cartDetail.product.price * cartDetail.quantity,
    0
  );

  return (
    <div className="main-cart-container">
      {cartDetails.map((cartDetail) => {
        const { product } = cartDetail;

        const imageUrl =
          product.images && product.images.length > 0
            ? product.images[0]
            : "https://via.placeholder.com/150";

        return (
          <div key={cartDetail.id} className="productList-container">
            <div className="productImage">
              <img src={imageUrl} alt={product.name || "Product Image"} />
            </div>
            <div className="cartContainer-productDetails">
              <div className="product-name">{product.name}</div>
              <div className="product-des">
                {product.description || "No description available"}
              </div>
              <div className="product-prize">${product.price}</div>
              <div className="size-quantity-container">
                <div className="product-size">
                  <select value={cartDetail.size}>
                    {(product.sizes || ["S", "M", "L", "XL"]).map(
                      (size, index) => (
                        <option key={index} value={size}>
                          {size}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div className="product-quantity">
                  <select value={cartDetail.quantity}>
                    {product.quantity ||
                      [1, 2, 3, 4, 5, 6].map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
              <div className="remove-container">
                <button
                  className="remove-button"
                  onClick={() => handleRemoveItems(cartDetail.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        );
      })}
      <div className="totalPriceContainer">
        Total Price: ${totalPrice.toFixed(2)}
      </div>
      <div className="place-order-container">
        <button className="place-order-button" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
