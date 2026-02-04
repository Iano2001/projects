import React from 'react';
import { FaHome, FaTh, FaUser, FaShoppingCart } from 'react-icons/fa';
import { Link } from "react-router-dom";

const BottomNavigation = () => {
  return (
    <div className="fixed bottom-0 w-full bg-gray-100 border-t border-gray-300">
      <div className="flex justify-around items-center py-2">
        <Link to="/" className="flex flex-col items-center">
          <FaHome className="text-2xl text-gray-800" />
          <span className="text-sm text-gray-600">Home</span>
        </Link>
        <Link to="/categories" className="flex flex-col items-center">
          <FaTh className="text-2xl text-gray-800" />
          <span className="text-sm text-gray-600">Categories</span>
        </Link>
        <Link to="/account" className="flex flex-col items-center">
          <FaUser className="text-2xl text-gray-800" />
          <span className="text-sm text-gray-600">Account</span>
        </Link>
        <Link to="/Cart" className="flex flex-col items-center">
          <FaShoppingCart className="text-2xl text-gray-800" />
          <span className="text-sm text-gray-600">Cart</span>
        </Link>
      </div>
    </div>
  );
};

export default BottomNavigation;
