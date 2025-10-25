import React from 'react'
import Button from './Button'
import i1 from "../assets/images/i1.png"
import i2 from "../assets/images/i2.png"

const Deals = () => {
  return (
    <div className="w-[90%] mx-auto mt-[50px]">
      <div className="flex flex-col lg:flex-row justify-between items-center text-center lg:text-left gap-5">
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-gray-900">
          Up to -40% 🎊 <span className="text-[#FC8A06]">Order.uk</span> exclusive deals
        </h1>

        <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 sm:gap-6">
          <h1 className="cursor-pointer hover:text-[#FC8A06] transition">Vegan</h1>
          <h1 className="cursor-pointer hover:text-[#FC8A06] transition">Sushi</h1>
          <Button text="Pizza & food" />
          <h1 className="cursor-pointer hover:text-[#FC8A06] transition">Others</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center mt-[50px]">
        <img src={i1} alt="deal 1" className="w-[300px] sm:w-[350px] rounded-xl shadow-md hover:scale-105 transition-transform duration-300" />
        <img src={i2} alt="deal 2" className="w-[300px] sm:w-[350px] rounded-xl shadow-md hover:scale-105 transition-transform duration-300" />
        <img src={i1} alt="deal 3" className="w-[300px] sm:w-[350px] rounded-xl shadow-md hover:scale-105 transition-transform duration-300" />
      </div>
    </div>
  )
}

export default Deals
