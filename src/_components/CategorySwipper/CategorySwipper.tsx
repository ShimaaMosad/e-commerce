"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { CategoryType } from "../../types/Category.type";

export default function CategorySwipper({ data }: { data: CategoryType[] }) {
  if (!data || data.length === 0) return null;

  return (
    <section
      aria-label="Shop Popular Categories"
      className="w-[92%] sm:w-[90%] lg:w-[80%] mx-auto my-6 overflow-hidden"
    >
      <h2 className="text-slate-700 font-semibold text-base sm:text-xl mb-3">
        Shop Popular Categories
      </h2>

      <Swiper
        slidesPerView={2}
        spaceBetween={12}
        loop={data.length > 4}
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 12,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 14,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 14,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 16,
          },
          1280: {
            slidesPerView: 7,
            spaceBetween: 16,
          },
        }}
      >
        {data.map((category) => (
          <SwiperSlide key={category._id} className="h-auto">
            <div className="flex flex-col items-center px-1">
              <div className="w-full h-[120px] sm:h-[140px] lg:h-[150px] overflow-hidden rounded-lg bg-slate-100 border border-slate-200/70">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={220}
                  height={160}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* مخفي تماماً على الموبايل، ظاهر في الشاشات المتوسطة والكبيرة */}
              <p
                title={category.name}
                className="hidden md:flex mt-2 w-full text-center text-xs sm:text-sm font-semibold text-slate-800 leading-snug line-clamp-2 min-h-[2.2em] items-center justify-center"
              >
                {category.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
