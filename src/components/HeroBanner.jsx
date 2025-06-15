import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export const HeroBanner = () => {
  const slides = [
    "https://img.freepik.com/premium-photo/online-fashion-shopping-with-laptop_23-2150400642.jpg?semt=ais_hybrid&w=740",
    "https://img.freepik.com/free-photo/laptop-shopping-bags-online-shopping-concept_1423-189.jpg?semt=ais_hybrid&w=740",
    "https://img.freepik.com/premium-photo/photocomposition-horizontal-online-shopping-banner_23-2151201782.jpg?semt=ais_hybrid&w=740",
    "https://img.freepik.com/premium-photo/happy-black-woman-shopaholic-walking-out-big-phone-mockup_116547-45181.jpg?semt=ais_hybrid&w=740",
    "https://img.freepik.com/free-photo/cyber-monday-shopping-sales_23-2148688508.jpg?semt=ais_hybrid&w=740",
  ];

  return (
    <section className="w-full px-4 py-8">
      <div className="max-w-4xl mx-auto overflow-hidden" role="region" aria-label="Featured Products Banner">
        <Swiper
          modules={[Pagination,A11y]}
          pagination={{ clickable: true }}
          loop={true}
          className="w-full h-64 md:h-[320px]"
        >
          {slides.map((src, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={src}
                loading="lazy"
                alt={`Online fashion shopping ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
