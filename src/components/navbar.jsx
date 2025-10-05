import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaShoppingCart } from "react-icons/fa";

const Navbar = ({ onLocationClick }) => {
  return (
    <nav className="flex justify-between items-center bg-white px-6 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onLocationClick}
          className="flex items-center gap-2 bg-[#A464CC] text-white px-4 py-2 rounded-full hover:bg-[#9246bb] transition"
        >
          <FaMapMarkerAlt />
          <div className="text-left leading-tight text-sm">
            <p className="font-bold">Change Branch</p>
            <span className="text-xs text-gray-100">Soul Coffee DHA</span>
          </div>
        </button>

        <button className="flex items-center gap-2 bg-[#A464CC] text-white px-4 py-2 rounded-full hover:bg-[#9246bb] transition">
          <FaPhoneAlt /> <span className="font-bold">0335 2428035</span>
        </button>
      </div>

      <div className="flex items-center justify-center">
        <div className="bg-[#A464CC] rounded-full w-16 h-16 flex items-center justify-center -mt-4 shadow-md">
          <h1 className="text-white text-xl font-bold">sou’l</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <FaShoppingCart className="text-[#A464CC]" size={24} />
      </div>
    </nav>
  );
};

export default Navbar;
