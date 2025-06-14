import React from "react";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiHeart, FiShoppingCart, FiSearch } from "react-icons/fi";
import { SearchBar } from "./SearchBar";

import { MobileSidebar } from "./MobileSidebar";

export const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileSearchOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header w-full>
      <div className="bg-black text-white text-sm h-13 md:h-11 flex items-center justify-center px-4">
        <p className=" text-xs md:text-sm text-center">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          <a
            href="#"
            className="underline font-semibold hover:text-gray-300 transition ml-2"
          >
            Shopnow
          </a>
        </p>
      </div>

      {/* Main Navbar */}
      <div className="bg-white">
        <div className="container mx-auto flex justify-between items-center h-20 px-4 ">
          {/* Left Side */}
          <div className="flex items-center space-x-8 md:space-x-24 bg-blue">
            <h1 className="text-xl font-bold text-black text-center">
              {" "}
              Ecommerce
            </h1>
            <nav className="hidden md:flex items-center space-x-8">
              {["/", "/contact"].map((path, i) => (
                <NavLink
                  key={i}
                  to={path}
                  className={({ isActive }) =>
                    `text-gray-700 hover:underline ${
                      isActive ? "underline font-medium" : ""
                    }`
                  }
                >
                  {path === "/"
                    ? "Home"
                    : path.replace("/", "").charAt(0).toUpperCase() +
                      path.slice(2)}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right side*/}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <SearchBar />
            </div>

            <NavLink to="/bookmarks">
            <FiHeart className="hidden md:block" size={20} />
            </NavLink>
            <NavLink to="/checkout">
              <FiShoppingCart
                className="hidden md:block cursor-pointer"
                size={20}
              />
            </NavLink>
            {/* Mobile Search Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
            >
              <FiSearch size={20} />
            </button>

            <button className="md:hidden" onClick={() => setSidebarOpen(true)}>
              <FiMenu size={24} />
            </button>
          </div>

          {/* Mobile Sidebar */}
          {sidebarOpen && (
            <>
              <div
                className="fixed inset-0 bg-opacity-100 z-30"
                onClick={() => setSidebarOpen(false)}
              />
              <MobileSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            </>
          )}
        </div>

        {/* Mobile Search Dropdown */}
        {isMobileSearchOpen && (
          <div className="md:hidden px-4 pb-3">
            <SearchBar />
          </div>
        )}

        <div className="h-[1px] bg-black w-full" />
      </div>
    </header>
  );
};
