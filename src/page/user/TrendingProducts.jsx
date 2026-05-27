import axios from "axios";
import { useEffect, useState } from "react";
import { FaCartPlus, FaHeart, FaRegHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const TrendingProducts = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Fetch Products
  const loadTrendingProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/trendingProducts",
      );

      setTrendingProducts(response.data);
    } catch (error) {
      console.error("Error fetching trending products:", error);
      toast.error("Failed to load products!");
    }
  };

  useEffect(() => {
    loadTrendingProducts();

    // Load favorites from localStorage
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(storedFavorites);
  }, []);

  // Toggle Favorite
  const toggleFavorite = (productId) => {
    let updatedFavorites = [];

    if (favorites.includes(productId)) {
      updatedFavorites = favorites.filter((id) => id !== productId);

      toast.error("Removed from favorites!");
    } else {
      updatedFavorites = [...favorites, productId];

      toast.success("Added to favorites!");
    }

    setFavorites(updatedFavorites);

    // Save to localStorage
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  // Add To Cart
  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = existingCart.find((item) => item.id === product.id);

    let updatedCart = [];

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    toast.success("Product added to cart!");
  };

  return (
    <div className="px-4 md:px-10 py-10 bg-gray-50">
      {/* Heading */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Trending Products</h2>

        <button className="text-sm font-medium text-blue-600 hover:underline">
          View All
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {trendingProducts.map((product) => {
          const isFavorite = favorites.includes(product.id);

          return (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 relative"
            >
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:scale-110 transition"
              >
                {isFavorite ? (
                  <FaHeart className="text-red-500 text-lg" />
                ) : (
                  <FaRegHeart className="text-gray-600 hover:text-red-500 text-lg transition" />
                )}
              </button>

              {/* Product Image */}
              <div className="overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="p-5">
                {/* Category */}
                <p className="text-sm text-gray-500 mb-1">{product.category}</p>

                {/* Title */}
                <h3 className="text-lg font-semibold line-clamp-1">
                  {product.title}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-bold text-black">
                    {(product.discountPrice * 96).toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                    })}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    {(product.price * 96).toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                    })}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2 text-yellow-500">
                  ⭐
                  <span className="text-gray-700 text-sm">
                    {product.rating.rate} ({product.rating.reviews} reviews)
                  </span>
                </div>

                {/* Add To Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="w-full mt-5 flex items-center justify-center gap-3 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition cursor-pointer"
                >
                  Add to Cart
                  <FaCartPlus />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrendingProducts;
