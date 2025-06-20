import React from "react";
import GooglePlay from "../assets/google-play-store-logo.svg";
import AppStore from "../assets/appstore.svg";
import QRCode from "../assets/Qrcode.svg";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className=" bg-black text-gray-700  ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12 px-4 justify-between">
        {/* Support */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white font-medium text-xl mb-6">Support</h3>
          <ul className="text-white space-y-2 text-sm text-center md:text-start">
            <li>
              <a href="/" aria-label="Location" className="hover:underline">
                Addis Ababa, Ethiopia
              </a>
            </li>
            <li>
              <a href="/" aria-label="Email" className="hover:underline">
                berrygebre@adler.cx
              </a>
            </li>
            <li>
              <a href="/" aria-label="Phone" className="hover:underline">
                +1111-1111-1111
              </a>
            </li>
          </ul>
        </div>

        {/* Account */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white font-medium text-xl mb-6">Account</h3>
          <ul className="text-white space-y-2 text-sm text-center md:text-start">
            <li>
              <a
                href="/checkout"
                aria-label="My account"
                className="hover:underline"
              >
                My Account
              </a>
            </li>
            <li>
              <a
                href="/checkout"
                aria-label="Log In"
                className="hover:underline"
              >
                Login / Register
              </a>
            </li>
            <li>
              <a href="/checkout" aria-label="Car" className="hover:underline">
                Cart
              </a>
            </li>
            <li>
              <a
                href="/checkout"
                aria-label="Wishlist"
                className="hover:underline"
              >
                Wishlist
              </a>
            </li>
            <li>
              <a href="/checkout" aria-label="Shop" className="hover:underline">
                Shop
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Link */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white font-medium text-xl mb-6">Quick Link</h3>
          <ul className="space-y-3 text-sm text-white text-center md:text-start">
            <li>
              <a
                href="/contact"
                aria-label="Privacy Policy"
                className="hover:underline"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/contact"
                aria-label="Terms Of Use"
                className="hover:underline"
              >
                Terms Of Use
              </a>
            </li>
            <li>
              <a href="/contact" aria-label="FAQ" className="hover:underline">
                FAQ
              </a>
            </li>
            <li>
              <a
                href="/contact"
                aria-label="Contact"
                className="hover:underline"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Download App */}
        <div className="flex flex-col w-full space-x-4 items-center md:items-start">
          <h3 className=" text-white font-medium text-xl mb-6">Download App</h3>
          <p className="text-white text-sm mb-4  flex-shrink-1">
            Save $3 with App New User Only
          </p>

          <div className="text-white flex items-center space-x-4 mb-4 flex-shrink-0">
            {/* QR Code */}
            <div className="flex-shrink-1">
              <img
                src={QRCode}
                alt="QR code to download our app"
                loading="lazy"
                className="sm:w-[96px] h-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-between h-full">
              <img
                src={GooglePlay}
                loading="lazy"
                alt="Download from Google Play"
                className="w-[120px] h-auto object-contain"
              />
              <img
                src={AppStore}
                alt="Download from Apple App Store"
                loading="lazy"
                className="w-[120px] h-auto object-contain"
              />
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex w-[200px]  md:w-full mx-auto mt-4 justify-around">
            <a
              href="/"
              aria-label="Facebook button"
              className="text-white hover:text-gray-500"
            >
              <FaFacebookF size={24} />
            </a>
            <a
              href="/"
              aria-label="Twitter button"
              className="text-white hover:text-gray-500"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="/"
              aria-label="Instagram button"
              className="text-white hover:text-gray-500"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="/"
              aria-label="LinkedIn button"
              className=" text-white hover:text-gray-500"
            >
              <FaLinkedinIn size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="h-[0.5px] bg-gray-300 mt-8 opacity-20" />

      <div className="flex justify-center items-center text-sm text-gray-400 py-5">
        &copy; {new Date().getFullYear()} Ecommerce. All rights reserved
      </div>
    </footer>
  );
};
