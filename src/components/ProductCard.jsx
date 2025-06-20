import React, { useState } from "react";
import { FiHeart, FiEye } from "react-icons/fi";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { BsStarHalf } from "react-icons/bs";
import { Link } from "react-router-dom";

import { useShopStore } from "@/store/useShopStore";
import PlaceHolderImage from "../assets/product-placeholder-images.webp";

export const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const [imageSrc, setImageSrc] = useState(product.image);
  const { lovedItems, toggleLove, addToCart } = useShopStore();
  const isLoved = lovedItems.find((item) => item.id === product.id);

  const handleImageError = () => {
    setImageSrc(PlaceHolderImage);
  };

  const renderStars = () => {
    const rating = product.rating.rate || 0;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const totalStars = 5;

    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<AiFillStar key={`full-${i}`} size={16} />);
    }

    if (hasHalfStar) {
      stars.push(<BsStarHalf key="half" size={16} />);
    }

    while (stars.length < totalStars) {
      stars.push(<AiOutlineStar key={`empty-${stars.length}`} size={16} />);
    }

    return <div className="flex items-center text-[#FFAD33]">{stars}</div>;
  };

  return (
    <div
      className="w-full max-w-xs bg-white  transition relative overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full rounded-sm bg-gray-100 h-64 overflow-hidden">
        <div className="flex justify-center h-full items-center px-12 py-4">
          <Link to={`/product/${product.id}`} className="block">
            <img
              src={imageSrc || PlaceHolderImage}
              alt={product.name || "Image from store"}
              onError={handleImageError}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </Link>
        </div>

        <div className="absolute top-2 right-2 flex flex-col space-y-2 z-10">
          <button
            className={`bg-white p-2 rounded-full shadow hover:bg-gray-100 ${
              isLoved ? "text-red-500" : "p-2"
            }`}
            aria-label="Bookmark"
            onClick={() => toggleLove(product)}
          >
            <FiHeart size={15} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            aria-label="Seen"
            className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <FiEye size={15} />
          </button>
        </div>

        {hovered && (
          <button
            aria-label="Add to cart"
            className="absolute bottom-0 w-full bg-black  text-white text-base font-medium py-3"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        )}
      </div>

      <div className="px-4 py-2">
        <h3 className="text-base font-medium text-black">{product.title}</h3>
        <p className="text-[#DB4444] font-medium ">${product.price}</p>

        <div className="flex items-center space-x-2 mt-1">
          {renderStars()}
          <span className="text-sm font-medium text-black opacity-50  ">
            ({product.rating.count || 0})
          </span>
        </div>
      </div>
    </div>
  );
};
