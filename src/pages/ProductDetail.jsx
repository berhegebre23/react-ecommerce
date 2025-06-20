import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaStar, FaTruck, FaUndo } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { useShopStore } from "@/store/useShopStore";
export const ProductDetail = () => {
  
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("blue");
  const [selectedSize, setSelectedSize] = useState("M");
  const sizes = ["XS", "S", "M", "L", "XL"];
  const navigate = useNavigate();

  const { lovedItems, toggleLove } = useShopStore();
  const isLoved = lovedItems.find((item) => item.id === product?.id);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p className="text-center">Loading...</p>;

  return (
    <div className="flex max-w-7xl mx-auto px-4 py-8 flex-col md:flex-row gap-8">
      <div className="w-full md:w-3/5 grid grid-cols-5 gap-6">
        <div className="col-span-1 flex flex-col gap-y-4">
          {[...Array(4)].map((_, index) => (
            <img
              key={index}
              src={product.image}
              alt={`Thumbnail ${index + 1}`}
              className="w-full p-2 h-30 object-contain rounded bg-[#F5F5F5]"
            />
          ))}
        </div>

        <div className="col-span-4 flex max-h-[532px] justify-center items-center bg-[#F5F5F5] p-4 rounded shadow">
          <img
            src={product.image}
            alt={product.title || "product from store"}
            className="object-contain h-[400px]"
          />
        </div>
      </div>
      <hr className=" h-[0.5px] my-8 bg-black opacity-50 block md:hidden" />

      <div className="w-full md:w-2/5 flex px-3 flex-col space-y-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={14} />
            ))}
          </div>
          <span>({product.rating?.count || 0})</span>
          <div className="h-4 border-l border-gray-400 mx-2"></div>
          <span className="text-[#00FF66] font-normal">In Stock</span>
        </div>

        <p className="text-2xl text-black font-normal ">${product.price}</p>

        <p className="text-black text-sm font-normal whitespace-pre-line leading-relaxed">
          {product.description}
        </p>

        <hr className="my-8" />

        <div className="flex items-center gap-4">
          <span className="min-w-[80px] font-normal text-xl text-black">
            Colours:
          </span>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="color"
                value="blue"
                aria-label="Choose color"
                checked={selectedColor === "blue"}
                onChange={() => setSelectedColor("blue")}
                className="hidden"
              />
              <span
                className={`w-4 h-4 rounded-full border-0 ${
                  selectedColor === "blue" ? "ring-2 bg-black" : ""
                }`}
                style={{ backgroundColor: "#A0BCE0" }}
              />
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="color"
                value="amber"
                aria-label="Choose color"
                checked={selectedColor === "amber"}
                onChange={() => setSelectedColor("amber")}
                className="hidden"
              />
              <span
                className={`w-4 h-4 rounded-full border-0 ${
                  selectedColor === "amber" ? "ring-2 bg-black" : ""
                }`}
                style={{ backgroundColor: "#DB4444" }}
              />
            </label>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 mb-0">
          <span className="min-w-[80px] text-xl font-normal text-black">
            Size:
          </span>
          <div className="flex gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                aria-label="Choose size"
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 border rounded shadow-sm ${
                  selectedSize === size
                    ? "bg-[#DB4444] text-white"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 my-8">
          <div className="flex items-center border rounded">
            <button
              onClick={handleDecrease}
              aria-label="Decrease Quantity"
              className="px-3 py-1 text-lg font-bold"
            >
              -
            </button>
            <div className="h-8 border-l border-gray-400 mx-1"></div>

            <span className="px-4 py-1">{quantity}</span>
            <button
              onClick={handleIncrease}
              aria-label="Increase Quantity"
              className="px-3 py-1 text-lg font-bold bg-amber-500 text-white"
            >
              +
            </button>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            aria-label="Buy now"
            className="bg-[#DB4444] hover:bg-red-600 text-white px-6 py-2 rounded shadow"
          >
            Buy Now
          </button>

          <button
            className={` p-2 border rounded shadow hover:bg-gray-100 ${
              isLoved ? "text-red-500" : "p-2"
            }`}
            aria-label="Bookmark item"
            onClick={() => toggleLove(product)}
          >
            <FiHeart size={20} />
          </button>
        </div>

        <div className="border mt-4 rounded shadow divide-y">
          <div className="flex gap-4 items-center p-4">
            <FaTruck className="text-gray-500" size={24} />
            <div>
              <p className="font-medium">Free Delivery</p>
              <p className="text-sm text-gray-600">
                Enter your postal code for Delivery Availability
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-center p-4">
            <FaUndo className="text-gray-500" size={24} />
            <div>
              <p className="font-medium">Return Delivery</p>
              <p className="text-sm text-gray-600">
                Free 30 Days Delivery Returns. Details
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
