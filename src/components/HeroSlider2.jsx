import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

const HeroSlider = () => {
  const slides = [
    { img: hero1, text: "Brewed for your Soul" },
    { img: hero2, text: "Taste the Soul of Coffee" },
    { img: hero3, text: "Fresh Beans, Bold Flavor" },
  ];

  return (
    <div className="my-8">
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-[450px] rounded-2xl overflow-hidden">
              <img
                src={slide.img}
                alt="coffee"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#A464CC]/60 flex flex-col justify-center items-center">
                <h2 className="text-white text-5xl font-extrabold uppercase tracking-wide">
                  HOT
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
