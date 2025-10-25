import React from "react";

const Button = ({ text }) => {
  return (
    <button
      className="bg-[#FC8A06] text-white w-[130px] h-11 rounded-4xl cursor-pointer">
      {text}
    </button>
  );
};

export default Button;
