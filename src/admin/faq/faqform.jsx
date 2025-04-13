// src/components/FaqForm.jsx
import React from "react";

export default function FaqForm() {
  return (
    <div className="flex justify-center items-center">
      <form className="w-full bg-white max-w-lg max-h-[280px] overflow-y-auto space-y-5 p-5 border border-gray-400 rounded-md shadow-sm">
        <textarea
          placeholder="FAQ Question"
          rows="2"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-700 placeholder-gray-400"
        />
        <textarea
          placeholder="FAQ Answer"
          rows="3"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-700 placeholder-gray-400"
        />
        <button
          type="submit"
          className="w-full py-2 text-white bg-blue-400 rounded-md hover:bg-blue-500"
        >
          Add FAQ
        </button>
      </form>
    </div>
  );
}
