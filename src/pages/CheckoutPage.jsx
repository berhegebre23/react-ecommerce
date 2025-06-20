import React, { useState } from "react";
import { CartSummary } from "@/components/CartSummary";

const mockedItems = [
  {
    name: "Red T-Shirt",
    price: 29.99,
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  },
  {
    name: "Wireless Headphones",
    price: 89.99,
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
  },
];

export const CheckoutPage = () => {
  const [saveInfo, setSaveInfo] = useState(false);

  const InputField = ({
    label,
    required = false,
    type = "text",
    optional = false,
  }) => (
    <div className="flex flex-col gap-1">
      <label className="text-base font-normal text-black opacity-40 ">
        {label} {required && <span className="text-red-500">*</span>}
        {optional && (
          <span className="text-gray-400 text-xs ml-1">(optional)</span>
        )}
      </label>
      <input
        type={type}
        required={required}
        className="bg-gray-100 px-4 py-2 rounded w-full outline-none focus:ring-2 focus:ring-red-400"
      />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-medium mb-8">Billing Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <form className="space-y-5">
          <InputField label="First Name" required />
          <InputField label="Company Name" />
          <InputField label="Street Address" required />
          <InputField label="Apartment / Floor, etc." optional />
          <InputField label="Town / City" required />
          <InputField label="Phone Number" type="tel" required />
          <InputField label="Email Address" type="email" required />

          <label className="flex items-start gap-2 text-sm mt-4">
            <input
              type="checkbox"
              checked={saveInfo}
              aria-level="Save this information"
              onChange={() => setSaveInfo(!saveInfo)}
              className="accent-red-500 mt-1 p-5"
            />
            <span>Save this information for faster check-out next time.</span>
          </label>
        </form>

        <hr className=" h-[0.5px] my-8 bg-black opacity-50 block md:hidden" />
        <CartSummary cartItems={mockedItems} />
      </div>
    </div>
  );
};
