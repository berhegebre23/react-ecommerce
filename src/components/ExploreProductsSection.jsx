import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ProductCard } from "../components/ProductCard";
import { FlashSalesHeader } from "./FlashSalesHeader";
import Button from "./Button";

export const ExploreProductsSection = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=20")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const firstRow = products.slice(8, 14);
  const secondRow = products.slice(14, 20);

  const handlePrev = () => {
    if (swiperInstance) swiperInstance.slidePrev();
  };

  const handleNext = () => {
    if (swiperInstance) swiperInstance.slideNext();
  };
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <FlashSalesHeader
        title="Explore Our Products"
        subtitle="Our Products"
        showCountdown={false}
        showNavigation={true}
        onPrev={handlePrev}
        onNext={handleNext}
      />
      <Swiper
        slidesPerView={4}
        spaceBetween={20}
        modules={[Navigation]}
        className="mySwiper my-8"
        breakpoints={{
          320: { slidesPerView: 1.2 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {firstRow.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        slidesPerView={4}
        spaceBetween={20}
        modules={[Navigation]}
        className="mySwiper"
        breakpoints={{
          320: { slidesPerView: 1.2 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {secondRow.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex my-8 items-center justify-center">
        <Button
          label="View All Products"
          onClick={() => navigate("#")}
          variant="primary"
          size="lg"
          rounded="sm"
        />
      </div>
    </section>
  );
};
