import React from "react";
import { FiSearch } from "react-icons/fi";

export const SearchBar = () => {
  return (
    <div className="relative w-full md:w-64 bg-gray-100 rounded-sm">
      <input
        type="text"
        placeholder="What are you looking for?"
        className="w-full py-2 pl-4 pr-12 text-sm focus:outline-none focus:ring-0"
      />
      <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-black text-lg pointer-events-none" />
    </div>
  );
};
