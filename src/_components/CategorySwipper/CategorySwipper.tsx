"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import React from "react";
import { CategoryType } from "../../types/Category.type";
import Image from "next/image";

export default function CategorySwipper({ data }: { data: CategoryType[] }) {
  return (
    <section
      aria-label="Popular categories"
      className="w-[92%] sm:w-[90%] lg:w-[80%] mx-auto my-6"
    >
      <h2 className="text-slate-600 font-semibold text-lg sm:text-xl mb-3">
        Shop Popular Categories
      </h2>

      <Swiper
        spaceBetween={10}
        slidesPerView={2}
        loop={data.length > 7}
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: { slidesPerView: 3, spaceBetween: 12 },
          640: { slidesPerView: 4, spaceBetween: 12 },
          768: { slidesPerView: 5, spaceBetween: 14 },
          1024: { slidesPerView: 6, spaceBetween: 16 },
          1280: { slidesPerView: 7, spaceBetween: 16 },
        }}
      >
        {data.map((category) => (
          <SwiperSlide key={category._id}>
            <div className="group flex flex-col items-center">
              <div className="w-full h-[120px] sm:h-[140px] lg:h-[150px] overflow-hidden rounded-lg bg-slate-100">
                <Image
                  alt={category.name}
                  src={category.image}
                  width={200}
                  height={150}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="mt-2 text-center text-xs sm:text-sm font-semibold text-slate-700 line-clamp-1">
                {category.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
