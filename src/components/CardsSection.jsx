// import React from "react";

// // 👇 Images import karo
// import img1 from "../assets/php.png";
// import img2 from "../assets/php1.png";
// import img3 from "../assets/php3.png";

// // 👇 Ab images ko cards ke andar assign karo
// const cards = [
//   { name: "Coffee A", price: 400, img: img1 },
//   { name: "Coffee B", price: 500, img: img2, tag: "Popular" },
//   { name: "Coffee C", price: 450, img: img3 },
// ];

// const CardsSection = () => {
//   return (
//     <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-3/4 mx-auto my-12">
//       {cards.map((item, i) => (
//         <div
//           key={i}
//           className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 duration-200"
//         >
//           {/* 👇 Ab image render ho gi */}
//           <img
//             src={item.img}
//             alt={item.name}
//             className="w-full h-56 object-cover"
//           />

//           <div className="p-4 flex flex-col gap-2">
//             <h3 className="text-lg font-semibold">{item.name}</h3>
//             <p className="text-gray-500">Rs. {item.price}</p>
//             {item.tag && (
//               <span className="text-xs bg-yellow-400 text-black w-fit px-3 py-1 rounded-md">
//                 {item.tag}
//               </span>
//             )}
//             <button className="mt-2 bg-[#A464CC] text-white py-2 rounded-full hover:bg-[#8a3bb8]">
//               Add to Cart
//             </button>
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// };

// export default CardsSection;
// import React from "react";

// // 👇 Images import karo
// import img1 from "../assets/php.png";
// import img2 from "../assets/php1.png";
// import img3 from "../assets/php3.png";
// import img4 from "../assets/php4.png";
// import img5 from "../assets/php5.png";
// import img6 from "../assets/php6.png";

// // 👇 Ab images ko cards ke andar assign karo
// const cards = [
//   { name: "Americano", price: 400, img: img1 },
//   { name: "Spanish", price: 550, img: img2 },
//   { name: "Latte", price: 500, img: img3 },
//   { name: "Vanilla Latte", price: 550, img: img4, tag: "Republic" },
//   { name: "Cappucino", price: 500, img: img5 },
//   { name: "Caramel Latte", price: 550, img: img6 },
// ];

// const CardsSection = () => {
//   return (
//     <section className="flex flex-col gap-4 w-3/4 mx-auto my-12">
//       {cards.map((item, i) => (
//         <div
//           key={i}
//           className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg duration-200 border border-gray-100 flex items-stretch"
//         >
//           {/* 👇 Left side - Small image */}
//           <div className="w-24 h-24 flex-shrink-0">
//             <img
//               src={item.img}
//               alt={item.name}
//               className="w-full h-full object-cover"
//             />
//           </div>

//           {/* 👇 Right side - Content */}
//           <div className="flex-1 p-4 flex flex-col justify-between">
//             <div>
//               {item.tag && (
//                 <span className="text-xs bg-gray-800 text-white w-fit px-2 py-1 rounded font-medium mb-1 inline-block">
//                   {item.tag}
//                 </span>
//               )}
//               <h3 className="text-lg font-semibold text-gray-800">
//                 {item.name}
//               </h3>
//             </div>
            
//             <div className="flex justify-between items-center mt-2">
//               <p className="text-gray-700 font-bold">Rs. {item.price}</p>
//               <button className="bg-[#A464CC] text-white py-1 px-6 rounded-full hover:bg-[#8a3bb8] transition-colors text-sm font-medium">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// };

// export default CardsSection;


// import React from "react";

// // 👇 Images import karo
// import img1 from "../assets/php.png";
// import img2 from "../assets/php1.png";
// import img3 from "../assets/php3.png";
// import img4 from "../assets/php4.png";
// import img5 from "../assets/php5.png";
// import img6 from "../assets/php6.png";

// // 👇 Ab images ko cards ke andar assign karo
// const cards = [
//   { name: "Americano", price: 400, img: img1 },
//   { name: "Spanish", price: 550, img: img2 },
//   { name: "Latte", price: 500, img: img3 },
//   { name: "Vanilla Latte", price: 550, img: img4, tag: "Republic" },
//   { name: "Cappucino", price: 500, img: img5 },
//   { name: "Caramel Latte", price: 550, img: img6 },
// ];

// const CardsSection = () => {
//   return (
//     <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-3/4 mx-auto my-12">
//       {cards.map((item, i) => (
//         <div
//           key={i}
//           className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg duration-200 border border-gray-100 flex items-stretch"
//         >
//           {/* 👇 Left side - Small image */}
//           <div className="w-24 h-24 flex-shrink-0">
//             <img
//               src={item.img}
//               alt={item.name}
//               className="w-full h-full object-cover"
//             />
//           </div>

//           {/* 👇 Right side - Content */}
//           <div className="flex-1 p-4 flex flex-col justify-between">
//             <div>
//               {item.tag && (
//                 <span className="text-xs bg-gray-800 text-white w-fit px-2 py-1 rounded font-medium mb-1 inline-block">
//                   {item.tag}
//                 </span>
//               )}
//               <h3 className="text-lg font-semibold text-gray-800">
//                 {item.name}
//               </h3>
//             </div>
            
//             <div className="flex justify-between items-center mt-2">
//               <p className="text-gray-700 font-bold">Rs. {item.price}</p>
//               <button className="bg-[#A464CC] text-white py-1 px-6 rounded-full hover:bg-[#8a3bb8] transition-colors text-sm font-medium">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// };

// export default CardsSection;
import React from "react";

// 👇 Images import karo
import img1 from "../assets/php.png";
import img2 from "../assets/php1.png";
import img3 from "../assets/php3.png";
import img4 from "../assets/php4.png";
import img5 from "../assets/php5.png";
import img6 from "../assets/php6.png";

// 👇 Ab images ko cards ke andar assign karo
const cards = [
  { name: "Americano", price: 400, img: img1 },
  { name: "Spanish", price: 550, img: img2 },
  { name: "Latte", price: 500, img: img3 },
  { name: "Vanilla Latte", price: 550, img: img4, tag: "Republic" },
  { name: "Cappucino", price: 500, img: img5 },
  { name: "Caramel Latte", price: 550, img: img6 },
];

const CardsSection = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-3/4 mx-auto my-12">
      {cards.map((item, i) => (
        <div
          key={i}
          className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg duration-200 border border-gray-100 flex items-stretch h-40" // Increased height to h-40
        >
          {/* 👇 Left side - Small image */}
          <div className="w-32 h-full flex-shrink-0"> {/* Increased width and full height */}
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 👇 Right side - Content */}
          <div className="flex-1 p-4 flex flex-col justify-between h-full">
            <div>
              {item.tag && (
                <span className="text-xs bg-gray-800 text-white w-fit px-2 py-1 rounded font-medium mb-2 inline-block">
                  {item.tag}
                </span>
              )}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.name}
              </h3>
            </div>
            
            {/* This div will push the price and button to the bottom */}
            <div className="mt-auto">
              <div className="flex justify-between items-center">
                <p className="text-gray-700 font-bold text-base">Rs. {item.price}</p>
                <button className="bg-[#A464CC] text-white py-2 px-6 rounded-full hover:bg-[#8a3bb8] transition-colors text-sm font-medium">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CardsSection;