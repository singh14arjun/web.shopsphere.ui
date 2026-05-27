import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const FeaturedCategories = () => {
  const [productCategories, setProductCategories] = useState([]);
  const [startIndex, setStartIndex] = useState(0);

  const intervalRef = useRef(null);

  const itemsPerPage = 4;

  const loadProductCategories = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/featuredCategories",
      );

      setProductCategories(response.data);
    } catch (error) {
      console.error("Error fetching product categories:", error);
    }
  };

  const nextProductCategories = () => {
    if (startIndex < productCategories.length - itemsPerPage) {
      setStartIndex((prev) => prev + 1);
    }
  };

  const prevProductCategories = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => prev - 1);
    }
  };

  useEffect(() => {
    loadProductCategories();
  }, []);

  useEffect(() => {
    if (productCategories.length === 0) return;

    intervalRef.current = setInterval(() => {
      setStartIndex((prev) => {
        if (prev >= productCategories.length - itemsPerPage) {
          return 0;
        }

        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [productCategories]);

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Featured Categories</h2>

        <div className="flex items-center gap-3">
          {/* Left Icon */}
          {startIndex > 0 && (
            <button
              onClick={prevProductCategories}
              className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition"
            >
              <FaChevronLeft />
            </button>
          )}

          {/* Right Icon */}
          {startIndex < productCategories.length - itemsPerPage && (
            <button
              onClick={nextProductCategories}
              className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition"
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out gap-6"
          style={{
            transform: `translateX(-${startIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {productCategories.map((category) => (
            <div
              key={category.id}
              className="min-w-[calc(25%-18px)] bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex-shrink-0"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-80 h-56 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold text-center">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCategories;
