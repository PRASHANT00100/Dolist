import React from "react";

const ThankYouCard = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-md text-center relative">
        <i
          className="fa-solid fa-xmark absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl cursor-pointer"
          onClick={onClose}
        ></i>

        <i
          class="fa-solid fa-heart fa-2xl mb-4 "
          style={{ color: "#ff0000" }}
        ></i>

        <h3 className="text-xl font-extrabold mb-2">
          Thank you for connect with us.
        </h3>
        <p className="text-gray-600 mb-6">
          Our team will contacting with you soon
        </p>

        <button
          onClick={onClose}
          className="p-2.5 bg-red-500 text-white  w-[80%] hover:bg-red-600 transition"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default ThankYouCard;
