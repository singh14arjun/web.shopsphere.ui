import { NavLink } from "react-router-dom";
import logo from "../../assets/images/shoplogo.png";
import {
  FaCartPlus,
  FaHeart,
  FaSearch,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";

const Header = () => {
  const navlinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const [numberOfItems] = useState(2);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 font-medium rounded-lg transition-all duration-300 cursor-pointer ` +
    (isActive
      ? `text-white bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-500/25`
      : `text-gray-700 hover:text-white hover:bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-lg hover:shadow-blue-500/25`);

  return (
    <header className="bg-gray-100 shadow-sm sticky top-0 z-50">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-4 lg:gap-8">
          {/* Logo */}
          <img
            src={logo}
            alt="Logo"
            className="w-28 sm:w-32 md:w-36 h-auto object-contain "
          />

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-4">
            {navlinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={navLinkClass}>
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          {/* Search Bar - ALWAYS VISIBLE */}
          <div className="relative w-full max-w-[180px] sm:max-w-xs md:max-w-sm lg:max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-gray-200 text-gray-700 
              placeholder:text-gray-500 focus:outline-none 
              focus:ring-2 focus:ring-blue-500 
              pl-4 pr-10 py-2 rounded-lg transition-all duration-300"
            />
            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-5 text-gray-700">
            <button className="hover:text-blue-600 transition">
              <FaHeart size={20} />
            </button>

            <button className="relative hover:text-blue-600 transition">
              <div
                className="absolute -top-2 -right-3 bg-red-500 text-white 
                text-xs font-bold rounded-full w-5 h-5 
                flex items-center justify-center"
              >
                {numberOfItems}
              </div>
              <FaCartPlus size={20} />
            </button>

            <button className="hover:text-blue-600 transition">
              <FaUser size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t ${
          isMenuOpen ? "max-h-[500px] py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-3 px-4">
          {navlinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="flex items-center justify-around border-t pt-4 mt-2 text-gray-700">
            <button className="flex flex-col items-center gap-1 hover:text-blue-600 transition">
              <FaHeart size={20} />
              <span className="text-sm">Wishlist</span>
            </button>

            <button className="relative flex flex-col items-center gap-1 hover:text-blue-600 transition">
              <div
                className="absolute -top-2 right-2 bg-red-500 text-white 
                text-[10px] font-bold rounded-full w-5 h-5 
                flex items-center justify-center"
              >
                {numberOfItems}
              </div>

              <FaCartPlus size={20} />
              <span className="text-sm">Cart</span>
            </button>

            <button className="flex flex-col items-center gap-1 hover:text-blue-600 transition">
              <FaUser size={20} />
              <span className="text-sm">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
