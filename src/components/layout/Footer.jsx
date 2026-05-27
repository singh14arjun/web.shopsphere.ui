import { IoMdCash, IoMdVideocam } from "react-icons/io";
import { FaFacebook, FaWallet, FaWhatsapp } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { BiWorld } from "react-icons/bi";

import logo from "../../assets/images/shoplogo.png";
const Footer = () => {
  return (
    <div className="bg-gray-100 mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10 px-10">
        <div className="flex flex-col gap-4">
          <img src={logo} alt="Shop Logo" className="h-10 w-36" />
          <p>
            Curating the finest products for a mordern high-performance
            lifestyle . Quality , clarity , and style delivered to your
            doorstep.
          </p>
          <div className="flex items-center gap-4">
            <BiWorld className="text-gray-500 text-xl" />
            <IoMdVideocam className="text-gray-500 text-xl" />
            <FiMessageSquare className="text-gray-500 text-xl" />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-semibold text-lg">Explore</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            <li>Home</li>
            <li>Shop</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-semibold text-lg">Company</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-semibold text-lg">Support</h1>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            <li>Help Center</li>
            <li>Shipping Policy</li>
            <li>Returns & Exchanges</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className=" flex flex-col md:flex-row items-center justify-between mx-10 border-t border-gray-300">
        <div className="flex items-center gap-2 py-4">
          <p>Copyright © {new Date().getFullYear()}</p>
          <p className="text-sm text-gray-500">All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4 py-4">
          <IoMdCash className="text-gray-500 text-xl" />
          <FaWallet className="text-gray-500 text-xl" />
          <FaFacebook className="text-blue-500 text-xl" />
          <FaWhatsapp className="text-green-500 text-xl" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
