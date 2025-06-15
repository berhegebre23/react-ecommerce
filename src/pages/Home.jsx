import React from "react";

import { HeroBanner } from "@/components/HeroBanner";
import { FlashSalesSection } from "@/components/FlashSalesSection";
import { ExploreProductsSection } from "@/components/ExploreProductsSection";
import { FullWidthPromotionImage } from "@/components/FullWidthPromotionImage";

function Home() {
  return (
    <>
      <HeroBanner />
      <FlashSalesSection />
      <FullWidthPromotionImage
        src="https://img.freepik.com/free-psd/black-friday-big-sale-social-media-post-design-template_47987-25239.jpg?ga=GA1.1.741305461.1749814804&semt=ais_hybrid&w=740"
        alt="Big Promotion Banner"
      />

      <ExploreProductsSection />
    </>
  );
}

export default Home;
