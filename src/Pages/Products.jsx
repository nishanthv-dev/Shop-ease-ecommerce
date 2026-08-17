import React from "react";
import {
  Link,
  Outlet,
  useSearchParams
} from "react-router-dom";

import useFetch from "../hooks/useFetch";

import ProductGrid from "../Components/ProductGrid";
import Loading from "../Components/Loading";
import ErrorMessage from "../Components/ErrorMessage";
import SearchBar from "../Components/SearchBar";

export default function Products() {

  const [searchParams, setSearchParams] =
    useSearchParams();

  const search =
    searchParams.get("search") || "";

  const category =
    searchParams.get("category") || "";

const {
  data,
  loading,
  error
} = useFetch(
  "https://dummyjson.com/products?limit=0"
);


  const handleSearch = (e) => {

    const value = e.target.value;

    if (value === "") {

      if (category) {

        setSearchParams({
          category: category
        });

      } else {

        setSearchParams({});

      }

    } else {

      setSearchParams({
        search: value
      });

    }

  };


let filteredProducts = data.products || [];


  if (search) {

    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())
    );

  }


  if (category) {

    filteredProducts = filteredProducts.filter(
      (product) =>
        product.category === category
    );

  }


  if (loading) {
    return <Loading />;
  }


  if (error) {
    return <ErrorMessage />;
  }


  return (
    <div className="products-page">

      <div className="products-header">

        <div>

          <p className="products-label">
            SHOP OUR COLLECTION
          </p>

          <h1>Our Products</h1>

          <p>
            Discover quality products at great prices.
          </p>

        </div>


        <SearchBar
          value={search}
          onChange={handleSearch}
        />

      </div>


      <div className="products-top">

        <h2>
          {category
            ? "Category Products"
            : "All Products"}
        </h2>
        <Link to="/categories"className="category-button"> Browse Categories</Link>

      </div>


      {filteredProducts.length > 0 ? (

        <ProductGrid
          products={filteredProducts}
        />

      ) : (

        <div className="no-products">

          <h2>No products found.</h2>

          <p>
            Try searching for another product.
          </p>

        </div>

      )}


      <Outlet />

    </div>
  );
}