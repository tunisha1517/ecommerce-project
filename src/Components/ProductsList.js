import { Link, useParams } from "react-router-dom";
import ProductCard from "./ProductsCard";
import { useEffect, useState, useMemo } from "react";
import FilterProducts from "./FilterProducts";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Utils/productSlice";
import Shimmer from "./Shimmer"; // Import shimmer component

const ProductList = () => {
  const dispatch = useDispatch();
  const [localFilters, setLocalFilters] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { product, loading } = useSelector((store) => store.all_Product); // Get loading state
  const filter = useParams();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const initialProducts = useMemo(() => {
    return product.filter(
      (singleproduct) =>
        singleproduct.targetAudience === filter.target_audience &&
        singleproduct.category === filter.category
    );
  }, [product, filter]);

  useEffect(() => {
    if (localFilters.length === 0) {
      setFilteredProducts(initialProducts);
    } else {
      setFilteredProducts(
        initialProducts.filter((product) =>
          localFilters.some((filter) => product.features.includes(filter))
        )
      );
    }
  }, [localFilters, initialProducts]);

  const handleChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setLocalFilters((prev) => [...prev, value]);
    } else {
      setLocalFilters((prev) => prev.filter((filter) => filter !== value));
    }
  };

  return (
    <div className="productList__container">
      <div className="productList__count">
        {filter.category || "All"}: {filteredProducts.length}
      </div>
      <div className="filter-productList-container">
        <div className="productList__filter">
          {["blue", "black", "green", "orange", "pink", "purple"].map(
            (filter, index) => (
              <div key={index}>
                <input
                  type="checkbox"
                  id={`filter-${index}`}
                  name="group1"
                  value={filter}
                  checked={localFilters.includes(filter)}
                  onChange={handleChange}
                />
                <label htmlFor={`filter-${index}`}>{filter}</label>
              </div>
            )
          )}
        </div>
        <div className="productList__product">
          {loading ? (
            <Shimmer /> // Show shimmer while loading
          ) : (
            filteredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id}>
                <ProductCard product={product} />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
