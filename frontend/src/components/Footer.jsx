import React from "react";
import Logo from "../assets/logo2.png";
import { Link } from "react-router-dom";
import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaTwitterSquare,
  FaWhatsappSquare,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="to-white bg-gradient-to-l from-red-100 shadow-md mt-16 border-t border-gray-200 rounded-lg">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-16 md:gap-32 text-gray-700">
        {/* 1 */}
        <div>
          <img src={Logo} alt="footer-logo" className="h-24  mb-3" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut,
            cumque.
          </p>
        </div>
        {/* 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:text-red-500">Home</Link>
            </li>
            <li>
              <Link className="hover:text-red-500">About</Link>
            </li>
            <li>
              <Link className="hover:text-red-500">Contact</Link>
            </li>
            <li>
              <Link className="hover:text-red-500">T&C</Link>
            </li>
          </ul>
        </div>
        {/* 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow us</h3>
          <div className="flex space-x-2 text-2xl ">
            <Link className="hover:text-blue-700">
              <FaFacebookSquare />
            </Link>

            <Link className="hover:text-pink-600">
              <FaInstagramSquare />
            </Link>

            <Link className="hover:text-blue-500">
              <FaTwitterSquare />
            </Link>

            <Link className="hover:text-green-500">
              <FaWhatsappSquare />
            </Link>
          </div>
        </div>
      </div>
      <div className="text-center text-sm text-gray-500 py-4 border-t border-gray-800">
        &copy; {new Date().getFullYear()} CopyRight By AR Shopping
      </div>
    </footer>
  );
};

export default Footer;
