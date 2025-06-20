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
      <FullWidthPromotionImage/>
      <ExploreProductsSection />
    </>
  );
}

export default Home;
