import React from 'react'
import i3 from "../assets/images/i3.svg"
import i4 from "../assets/images/i4.svg"
import i5 from "../assets/images/i5.svg"
import i6 from "../assets/images/i6.svg"
import i7 from "../assets/images/i7.svg"

const Restaurants = () => {
  return (
    <div className='pl-[70px] pr-[70px] mt-[50px]'>
      <h1 className='text-[32px] text-center md:text-left font-semibold'>
        Popular Restaurants
      </h1>

      <div className='flex flex-wrap justify-center md:justify-around items-center gap-8 mt-[50px]'>
        {[i3, i4, i5, i6, i7,].map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`restaurant-${index}`}
            className='hover:shadow-xl transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer'
          />
        ))}
      </div>
    </div>
  )
}

export default Restaurants
