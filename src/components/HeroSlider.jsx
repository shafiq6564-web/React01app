import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

// ✅ Images (place inside src/assets folder)
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";

const HeroSlider = () => {
  const slides = [
    { img: img1 },
    { img: img2 },
    { img: img3 },
  ];

  return (
    <Swiper
      navigation={true}
      modules={[Navigation, Autoplay]}
      autoplay={{
        delay: 1000, // slide every 1 second
        disableOnInteraction: false,
      }}
      loop={true}
      className="mySwiper"
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="relative w-full h-[750px]">
            <img
              src={slide.img}
              alt="coffee"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-start px-16 bg-[#00000033]">
              <h2 className="text-white text-5xl font-extrabold max-w-md leading-snug">
                designed by shafiq ur rehman
              </h2>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroSlider;
