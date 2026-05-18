import { useState } from "react";
import products from "../Utils/mockData";

const Home = () => {
  const [updatedProductsList, setUpdatedProductsList] = useState(products);

  return (
    <div className="Home">
      <div className="bestSeller">
        <h3> BestSeller </h3>
        <div className="bestSeller-Container">
          {updatedProductsList
            .filter((products) => products.rating > 4.0)
            .map((products) => {
              return (
                <div className="bestSeller_Content">
                  <img src={products.images[0]} width="200px" height="200px" />
                </div>
              );
            })}
          <button className="nextbestseller">next</button>
        </div>
      </div>
      <div className="Men-Container">
        <h3> Men Collection </h3>
        {updatedProductsList
          .filter((products) => products.rating > 4.0)
          .map((products) => {
            return (
              <img src={products.images[0]} width="200px" height="200px" />
            );
          })}
      </div>
      <div className="Women-Container">
        <h3> Women Collection </h3>
        {updatedProductsList
          .filter((products) => products.rating > 4.0)
          .map((products) => {
            return (
              <img src={products.images[0]} width="200px" height="200px" />
            );
          })}
      </div>
      <div className="Kid-Container">
        <h3> Kid Collection </h3>
        {updatedProductsList
          .filter((products) => products.rating > 4.0)
          .map((products) => {
            return (
              <img src={products.images[0]} width="200px" height="200px" />
            );
          })}
      </div>
      <div className="50%-Discount-container">
        <h3> 50% Discount </h3>
        {updatedProductsList
          .filter((products) => products.rating > 4.0)
          .map((products) => {
            return (
              <img src={products.images[0]} width="200px" height="200px" />
            );
          })}
      </div>
    </div>
  );
};
export default Home;
