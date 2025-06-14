import React from "react";
import { useRef, useState } from "react";
import { FlashSalesHeader } from "./FlashSalesHeader.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Button from "./Button.jsx";
import { ProductCard } from "./ProductCard.jsx";

const dummyProducts = [
  {
    id: 1,
    title: "Product 1",
    price: 29.99,
    rating: 5,
    ratingCount: 700,
    image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg",
  },
  {
    id: 2,
    title: "Product 2",
    price: 39.99,
    rating: 4,
    ratingCount: 200,
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
  },
  {
    id: 3,
    title: "Product 3",
    price: 24.99,
    rating: 4.5,
    ratingCount: 680,
    image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg",
  },
  {
    id: 4,
    title: "Product 4",
    price: 19.99,
    rating: 2,
    ratingCount: 25,
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg",
  },
  {
    id: 5,
    title: "Product 5",
    price: 49.99,
    rating: 5,
    ratingCount: 500,
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  },
  {
    id: 6,
    title: "Product 6",
    price: 60.99,
    rating: 3.5,
    ratingCount: 150,
    image:
      "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
  },
  {
    id: 7,
    title: "Product 7",
    price: 79.99,
    rating: 2.5,
    ratingCount: 50,
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
  },
];

export const FlashSalesSection = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handlePrev = () => {
    if (swiperInstance) swiperInstance.slidePrev();
  };

  const handleNext = () => {
    if (swiperInstance) swiperInstance.slideNext();
  };

  return (
    <section className="flex flex-col my-10 gap-4 px-4 w-full max-w-screen-xl mx-auto  ">
      <div className="flex flex-[1]">
        <FlashSalesHeader onPrev={handlePrev} onNext={handleNext} />
      </div>

      <div className="flex flex-[10] p-4">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          onSwiper={setSwiperInstance}
          className="w-full h-64 md:h-[360px]"
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {dummyProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex items-center justify-center">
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
