"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { CategoryType } from "../../types/Category.type";

export default function CategorySwipper({ data }: { data: CategoryType[] }) {
  if (!data?.length) return null;

  return (
    <section
      aria-label="Shop Popular Categories"
      className="w-[92%] sm:w-[90%] lg:w-[80%] mx-auto my-6"
    >
      <h2 className="text-slate-600 font-semibold text-base sm:text-lg mb-3">
        Shop Popular Categories
      </h2>

      <Swiper
        slidesPerView={2}
        spaceBetween={12}
        loop={data.length > 7}
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: { slidesPerView: 3, spaceBetween: 12 },
          640: { slidesPerView: 4, spaceBetween: 14 },
          1024: { slidesPerView: 6, spaceBetween: 16 },
          1280: { slidesPerView: 7, spaceBetween: 16 },
        }}
      >
        {data.map((category) => (
          <SwiperSlide key={category._id}>
            <div className="flex flex-col items-center">
              <div className="w-full h-[120px] sm:h-[140px] lg:h-[150px] overflow-hidden rounded-lg bg-slate-100">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={200}
                  height={150}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 w-full text-center text-xs sm:text-sm font-semibold text-slate-800 truncate">
                {category.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
