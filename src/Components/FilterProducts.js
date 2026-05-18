import React, { useEffect, useState } from "react";
const FilterProducts = ({ selectedFilters, onFilterChange }) => {
  const [localFilters, setLocalFilters] = useState(selectedFilters);

  const handleChange = (event) => {
    const { value, checked } = event.target;

    if (checked) {
      setLocalFilters((prev) => [...prev, value]);
    } else {
      setLocalFilters((prev) => prev.filter((filter) => filter !== value));
    }
  };

  // Notify parent component of filter changes
  console.log(selectedFilters);
  useEffect(() => {
    onFilterChange(localFilters);
  }, [localFilters, onFilterChange]);
  return (
    <div>
      <div>
        <h4>Colors</h4>
        <form>
          {["Blue", "Black", "Green", "Orange", "Pink", "Purple"].map(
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
        </form>
      </div>
      <div>
        <h4>Discount Range</h4>
        <form>
          {["60%", "50%", "40%", "30%", "20%", "10%"].map((filter, index) => (
            <div key={index}>
              <input
                type="checkbox"
                id={`filter-${index}`}
                value={filter}
                checked={localFilters.includes(filter)}
                onChange={handleChange}
              />
              <label htmlFor={`filter-${index}`}>{filter}</label>
            </div>
          ))}
        </form>
      </div>
    </div>
  );
};

export default FilterProducts;
