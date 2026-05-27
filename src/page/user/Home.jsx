import React from "react";
import ImageSlider from "./ImageSlider";
import FeaturedCategories from "./FeaturedCategories";
import TrendingProducts from "./TrendingProducts";

const Home = () => {
  return (
    <>
      {/* <ImageSlider /> */}

      <p className="text-center mt-6 text-lg text-gray-700">
        Welcome to ShopSphere! Explore our wide range of products and enjoy
        seamless shopping experience.
      </p>
      <FeaturedCategories />
      <TrendingProducts />
    </>
  );
};

export default Home;
