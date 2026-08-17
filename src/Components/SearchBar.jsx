import React from "react";

export default function SearchBar({
  value,
  onChange
}) {

  return (
    <div className="product-search">

      <span className="search-icon">
        🔍
      </span>

      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={onChange}
      />

    </div>
  );
}