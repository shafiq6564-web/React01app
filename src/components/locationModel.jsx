import React from "react";

const LocationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-xl p-6 w-96">
        <h3 className="text-2xl font-bold mb-4 text-[#A464CC]">
          Select Your Branch
        </h3>
        <select className="w-full border rounded-lg p-2 mb-5">
          <option>🌿 Soul Coffee DHA</option>
          <option>☕ Soul Coffee Clifton</option>
          <option>🌸 Soul Coffee Gulshan</option>
        </select>
        <button
          onClick={onClose}
          className="w-full bg-[#A464CC] text-white py-2 rounded-lg hover:bg-[#9246bb] transition"
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default LocationModal;
