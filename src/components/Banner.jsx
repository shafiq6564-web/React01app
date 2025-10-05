import React from "react";
// 🖼️ Yahan apni image import karni hai — baad me lagana
// import bannerImg from "../assets/banner.jpg";  // 👈 Example path
import img3 from "../assets/img3.png";
const Banner = () => {
  return (
    <div className="w-3/4 mx-auto my-8 rounded-xl overflow-hidden shadow-lg">
         <img src={img3} alt="Banner" className="w-full h-[400px] object-cover" />
      {/* 👇 Yahan apni image lagani hai */}
      {/* <img src={bannerImg} alt="Banner" className="w-full h-[400px] object-cover" /> */}
      {/* 🔻 Comment yahan rakha hai jahan image lagani hai */}
      {/* 👉 Yahan image lagani ha */}
    </div>
  );
};

export default Banner;
