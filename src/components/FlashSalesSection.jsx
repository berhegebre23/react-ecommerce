import React from "react";
import {useState, useEffect } from "react";
import { FlashSalesHeader } from "./FlashSalesHeader.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Button from "./Button.jsx";
import { ProductCard } from "./ProductCard.jsx";
import { useNavigate } from 'react-router-dom';


export const FlashSalesSection = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [flashyProducts, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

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
          {flashyProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="flex items-center justify-center">
        <Button
          label="View All Products"
          onClick={() => navigate("/products/all")}
          variant="primary"
          size="lg"
          rounded="sm"
        />
      </div>
    </section>
  );
};
