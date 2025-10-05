import React from "react";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex justify-center items-center py-4 bg-white shadow-md">
      <div className="w-3/4 flex items-center border border-[#A464CC] rounded-full px-4 py-2">
        <input
          type="text"
          placeholder="Search for cappucino ..."
          className="w-full outline-none px-3 text-gray-600"
        />
        <button className="text-[#A464CC]">
          <Search size={22} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
