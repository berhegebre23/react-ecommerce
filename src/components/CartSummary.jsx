import React from "react";
import { FaCcVisa, FaCcMastercard } from "react-icons/fa";

export const CartSummary = ({ cartItems = [] }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-white p-6  w-full space-y-4">
      {cartItems.map((item, idx) => (
        <div key={idx} className="flex items-center gap-4 pb-2">
          <img
            src={item.image}
            alt={item.name || "Item from store"}
            loading="lazy"
            className="w-12 h-12 object-contain"
          />
          <span className="flex-1 text-base font-normal text-black">
            {item.name}
          </span>
          <span className="text-base font-normal text-black">
            ${item.price.toFixed(2)}
          </span>
        </div>
      ))}

      <div className="flex justify-between">
        <p className="text-base font-normal text-black">Subtotal</p>
        <p className="text-base font-normal text-black">
          ${subtotal.toFixed(2)}
        </p>
      </div>

      <hr className="bg-white opacity-40 my-8" />

      <div className="flex justify-between">
        <p className="text-base font-normal text-black">Shipping:</p>
        <p className="text-base font-normal text-black">
          {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
        </p>
      </div>

      <hr className="bg-white opacity-40 my-8" />

      <div className="flex justify-between text-lg font-bold">
        <p className="text-base font-normal text-black">Total:</p>
        <p className="text-base font-normal text-black">${total.toFixed(2)}</p>
      </div>

      <div className="flex justify-between items-center mt-4">
        <label className="flex items-center gap-2">
          <input type="radio" name="payment" className="accent-[#DB4444]" />
          <span className="text-base font-normal text-black">Bank</span>
        </label>
        <div className="flex gap-2 text-2xl text-gray-600">
          <FaCcVisa />
          <FaCcMastercard />
        </div>
      </div>

      <label className="flex items-center gap-2">
        <input type="radio" name="payment" className="accent-[#DB4444]" />
        <span className="text-base font-normal text-black">
          Cash on Delivery
        </span>
      </label>

      <div className="flex gap-2 mt-2">
        <input
          type="text"
          aria-label="Coupon Code"
          placeholder="Coupon Code"
          className="flex-4 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
        />
        <button aria-label="Coupon Code" className="flex-3 bg-[#DB4444] text-[#F1F1F1] px-4 py-2 rounded text-base font-medium hover:bg-red-600 transition">
          Apply Coupon
        </button>
      </div>

      <button aria-label="Place order" className="w-full md:w-max  bg-[#DB4444] text-[#F1F1F1] px-6 py-3 rounded text-base font-medium mt-4 hover:bg-red-600 transition">
        Place Order
      </button>
    </div>
  );
};
