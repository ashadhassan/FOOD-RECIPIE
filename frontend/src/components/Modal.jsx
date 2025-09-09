import React from "react";
import"../index.css"

export default function Modal({ children, onClose }) {
  return (
    <>
      {/* backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        onClick={onClose}
      ></div>

      {/* modal content */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div
          className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-md relative"
          onClick={(e) => e.stopPropagation()} // backdrop click avoid
        >
          {/* close button */}
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            ✖
          </button>
          {children}
        </div>
      </div>
    </>
  );
}
