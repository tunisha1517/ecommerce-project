const ProductCard = ({ product }) => {
  const imageUrl = product.images?.[0];
  return (
    <div className="products ">
      <div className="product-container">
        <div className="product-Card">
          <img src={imageUrl} alt="" className="product-img" />

          <div className="products-details">
            <div className="product__name">
              <h4>{product.name}</h4>
            </div>
            <div className="product-description">
              <h6>{product.description}</h6>
            </div>
            <div className="product-price">
              <h5>{product.price}</h5>
            </div>
            <div className="product-size"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
