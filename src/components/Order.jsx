import React from "react";

const Order = ({ logo, text, name }) => {
  return (
    <div className="w-[380px] h-40 bg-white rounded-2xl shadow-md flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-all duration-300 cursor-pointer">
      <div className=" flex items-center justify-center rounded-full">
        {logo}
      </div>

      <h3 className="text-gray-900 text-[18px] font-semibold">{text}</h3>

      <p className="text-gray-500 text-[14px]">{name}</p>
    </div>
  );
};

export default Order;
