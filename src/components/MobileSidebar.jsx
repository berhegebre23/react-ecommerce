import React from 'react'
import { FiX } from "react-icons/fi";

export const MobileSidebar = ({isOpen, onClose}) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-black z-40 p-4 shadow transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      
      <div className="flex justify-end">
        <button onClick={onClose}>
          <FiX size={24} color='white' />
        </button>
      </div>

     
      <nav className="mt-6 flex flex-col space-y-4 text-lg">
        <a href="/" className="hover:underline text-white">Home</a>
        <a href="/contact" className="hover:underline text-white">Contact</a>
        <a href="/checkout" className="hover:underline text-white">Checkout</a>
      </nav>
    </div>  )
}
