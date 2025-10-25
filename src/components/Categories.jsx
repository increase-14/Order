import React from "react";

const Categories = ({ title, image, restaurants }) => {
  const parts = title.split("...");

  return (
   <div className="mt-[50px]">
     <div className="w-full max-w-[300px] sm:max-w-[260px] md:max-w-[280px] lg:max-w-[300px] mx-auto mt-6">
      <div className="rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-40 sm:h-44 md:h-48 lg:h-52 object-cover"
        />
        <div className="bg-[#0B0B22] text-white p-3 sm:p-4 text-center">
          {parts.map((part, index) => (
            <h3
              key={index}
              className="font-semibold text-base sm:text-lg md:text-xl leading-tight"
            >
              {part.trim()}
            </h3>
          ))}
          <p className="text-xs sm:text-sm text-gray-300 mt-1">{restaurants}</p>
        </div>
      </div>
    </div>
   </div>
  );
};

export default Categories;
