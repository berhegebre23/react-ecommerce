import React from "react";
import { useMediaPredicate } from "react-media-hook";

import BannerSection from "@/assets/banners/banner-section.avif";
import BannerSectionMobile from "@/assets/banners/banner-section-mobile.avif";
export const FullWidthPromotionImage = () => {
  
  const isMobile = useMediaPredicate("(max-width: 767px)");
  const image = isMobile ? BannerSectionMobile : BannerSection;
  
  return (
    <div className="w-full mx-auto px-4 mt-20 mb-8  max-w-screen-xl ">
      <img
        src={image}
        alt="Big Promotion Banner"
        loading="lazy"
        className="w-full object-fill md:object-cover h:164 md:max-h-[400px]"
      />
    </div>
  );
};
