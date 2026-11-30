"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import img1 from "../../../public/images/slider-image-1.jpeg";
import img2 from "../../../public/images/slider-image-2.jpeg";
import img3 from "../../../public/images/slider-image-3.jpeg";
import img4 from "../../../public/images/grocery-banner-2.jpeg";

const slides = [
  { src: img1, alt: "Slider banner 1" },
  { src: img3, alt: "Slider banner 2" },
  { src: img4, alt: "Grocery banner" },
];

export default function MainSlider() {
  return (
    <section
      aria-label="Main promotions"
      className="w-[92%] sm:w-[90%] lg:w-[80%] mx-auto my-4 flex flex-col lg:flex-row gap-3"
    >
      {/* Main Carousel */}
      <div className="w-full lg:w-3/4 min-w-0">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          loop
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="rounded-lg overflow-hidden"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <Image
                src={slide.src}
                alt={slide.alt}
                priority={index === 0}
                className="w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[400px] object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Side Banners */}
      <div className="w-full lg:w-1/4 grid grid-cols-2 lg:grid-cols-1 gap-3">
        <Image
          src={img2}
          alt="Side banner 1"
          className="w-full h-[140px] sm:h-[180px] lg:h-[194px] object-cover rounded-lg"
        />
        <Image
          src={img3}
          alt="Side banner 2"
          className="w-full h-[140px] sm:h-[180px] lg:h-[194px] object-cover rounded-lg"
        />
      </div>
    </section>
  );
}
