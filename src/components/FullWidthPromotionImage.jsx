import React from 'react'

export const FullWidthPromotionImage = ({ src, alt = "Promotional Banner" }) => {
    return (
        <div className="w-full mx-4 mt-20 mb-8  max-w-screen-xl ">
          <img
            src={src}
            alt={alt}
            className="w-full object-cover  max-h-[400px]"
          />
        </div>
      );
    };
