import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { addTocart } from "../Services/cartService";
import { removeProductFromWishlist } from "../Utils/wishlistSlice";
import { addProductToWishlist } from "../Services/wishlistService";

const ProductDetails = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const { productsId } = useParams();
  const productId = parseInt(productsId, 10);
  const dispatch = useDispatch();
  const cart = useSelector((store) => store.cart.selectedProducts);
  const product = useSelector((store) => store.all_Product.product);
  const productWishlist = useSelector(
    (store) => store.wishlist_Products.wishlist
  );
  console.log("wishlist", productWishlist);

  let updatedProductList = product.find((product) => product.id == productId);
  console.log(updatedProductList);

  const productExists =
    updatedProductList &&
    productWishlist.some(
      (productWish) => productWish.product.id === updatedProductList.id
    );
  const [wishlistbutton, setwishlistbutton] = useState(
    productExists ? "Wishlisted" : "Add to Wishlist"
  );
  console.log(wishlistbutton);
  const [cartDetail, setCartDetail] = useState({
    userId: user.id || "",
    productId: "",
    quantity: 1,
    size: "",
  });
  console.log(user[0].id);

  const [wishListDetails, setWishlistDetails] = useState({
    userId: user[0].id || "",
    productId: "",
  });

  const addSelectedSize = (product, size) => {
    setCartDetail((prevDetail) => ({
      ...prevDetail,
      userId: user[0].id,
      productId: product.id,
      quantity: 1,
      size: size,
    }));
  };

  const handleCart = () => {
    if (!cartDetail.size) {
      alert("Please select a size before adding to cart");
      return;
    }

    const existingProduct = cart.find(
      (p) => p.productId === cartDetail.productId
    );
    if (existingProduct) {
      setCartDetail((prevDetail) => ({
        ...prevDetail,
        quantity: prevDetail.quantity + 1,
      }));
    }

    console.log(cartDetail);
    addTocart(cartDetail);
  };
  console.log("productExists", productExists);

  const handleWishlist = () => {
    setWishlistDetails((prevDetails) => {
      const updatedDetails = {
        ...prevDetails,
        userId: user[0].id,
        productId: updatedProductList.id,
      };

      if (productExists) {
        console.log("inside" + productWishlist.id);

        dispatch(removeProductFromWishlist(productWishlist.id));
        setwishlistbutton("Add to Wishlist");
      } else {
        setwishlistbutton("Wishlisted");
        addProductToWishlist(updatedDetails);
      }

      return updatedDetails;
    });
  };

  if (!updatedProductList) {
    return <div className="product-not-found">Product not found</div>;
  }

  return (
    <div className="main-productDetailsContainer">
      <div className="productImages">
        <img
          className="main-image"
          src={updatedProductList?.images?.[0] || "default-image.jpg"}
          alt={updatedProductList.name}
        />
        <div className="thumbnail-images">
          {updatedProductList?.images?.slice(1).map((imageUrl, index) => (
            <img
              key={index}
              src={imageUrl}
              alt={`${updatedProductList.name} ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="productDetails">
        <div className="productName">
          <h2>{updatedProductList.name}</h2>
        </div>
        <div className="productDescription">
          <h3>{updatedProductList.description}</h3>
        </div>
        <div className="product-size">
          {updatedProductList.sizes.map((size) => (
            <div className="size-button-container" key={size}>
              <button
                className="size-button"
                onClick={() => addSelectedSize(updatedProductList, size)}
              >
                {size}
              </button>
            </div>
          ))}
        </div>
        <div className="wishlist-button-container">
          <button className="wishlist-button" onClick={handleWishlist}>
            {wishlistbutton}
          </button>
        </div>
        <div className="div-buttons">
          <button className="addtocart-button" onClick={handleCart}>
            Add to Cart
          </button>
          <button className="buynow-button">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
