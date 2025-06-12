import React from 'react'
import {
    FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn,} from 'react-icons/fa';
  import { NavLink } from 'react-router-dom';


export const Footer = () => {
  return (
    <footer className=" bg-black text-gray-700  mt-10 ">
    
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12">
      {/* Support */}
      <div>
        <h3 className="text-white font-medium text-xl mb-6">Support</h3>
        <ul className="text-white space-y-2 text-sm">
          <li><a href="#" className="hover:underline">Addis Ababa, Ethiopia</a></li>
          <li><a href="#" className="hover:underline">berrygebre@adler.cx</a></li>
          <li><a href="#" className="hover:underline">+1111-1111-1111</a></li>
        </ul>
      </div>

      {/* Account */}
      <div>
        <h3 className="text-white font-medium text-xl mb-6">Account</h3>
        <ul className="text-white space-y-2 text-sm">
          <li><a href="#" className="hover:underline">My Account</a></li>
          <li><a href="#" className="hover:underline">Login / Register</a></li>
          <li><a href="#" className="hover:underline">Cart</a></li>
          <li><a href="#" className="hover:underline">Wishlist</a></li>
          <li><a href="#" className="hover:underline">Shop</a></li>
        </ul>
      </div>

      {/* Quick Link */}
      <div>
        <h3 className="text-white font-medium text-xl mb-6">Quick Link</h3>
        <ul className="space-y-3 text-sm text-white">
          <li><a href="#" className="hover:underline">Privacy Policy</a></li>
          <li><a href="#" className="hover:underline">Terms Of Use</a></li>
          <li><a href="#" className="hover:underline">FAQ</a></li>
          <li><a href="#" className="hover:underline">Contact</a></li>

        </ul>
      </div>

      {/* Download App */}
      <div >
        <h3 className=" text-white font-medium text-xl mb-6">Download App</h3>
        <p className="text-white text-sm mb-4">Save $3 with App New User Only</p>
        <div className="text-white flex items-center space-x-4 mb-4">
          {/* QR Code */}
          <img src="/qr.png" alt="QR Code" className="w-16 h-16" />
          <div className="flex flex-col space-y-2">
            <img src="/google-play.png" alt="Google Play" className="h-8" />
            <img src="/app-store.png" alt="App Store" className="h-8" />
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-2 mt-4 justify-evenly">
          <a href="#" className="text-white hover:text-black">
            <FaFacebookF size={24} />
          </a>
          <a href="#" className="text-white hover:text-black">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="text-white hover:text-black">
            <FaInstagram size={24} />
          </a>
          <a href="#" className=" text-white hover:text-black">
            <FaLinkedinIn size={24} />
          </a>
        </div>
      </div>
    </div>



  
    <div className="h-[0.5px] bg-gray-300 mt-8" />


    <div className="flex justify-center items-center text-sm text-gray-500 py-5">
     &copy; {new Date().getFullYear()} Ecommerce. All rights reserved.
    </div>
  </footer>
  )
}
