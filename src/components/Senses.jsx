import React from "react";
import Button from "./Button";
import p1 from "../assets/images/p1.svg";
import p2 from "../assets/images/p2.svg";
import Order from "./Order";
import logo from "../assets/images/logo.svg";

const Senses = () => {
  return (
    <div className="flex justify-center mt-[50px]">
      <div className="bg-[#03081F] w-[90%] rounded-xl flex flex-col lg:flex-row items-center lg:items-stretch overflow-hidden">
        
        <div className="flex-1 flex flex-col justify-center p-6 sm:p-10 lg:pl-[50px]">
          <h1 className="text-white text-[18px] sm:text-[20px]">
            Order Restaurant food, takeaway and groceries.
          </h1>

          <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] text-white pt-[15px] pb-[15px] leading-tight">
            Feast Your Senses <br />
            <span className="text-[#FC8A06]">Fast and Fresh</span>
          </h1>

          <h1 className="text-white pb-[15px] text-[13px] sm:text-[15px]">
            Enter a postcode to see what we deliver
          </h1>

          <div className="flex items-center bg-white rounded-full overflow-hidden w-full sm:w-[400px] md:w-[500px] shadow-md">
            <input
              type="text"
              placeholder="e.g. EC4R 3TE"
              className="flex-1 px-4 py-2 text-gray-700 text-sm outline-none"
            />
            <Button text="Search" />
          </div>
        </div>

        <div className="relative flex justify-center items-center flex-1 mt-10 lg:mt-0">
          <img
            src={p1}
            alt="shadow"
            className="absolute -left-8 top-10 z-0 w-[250px] sm:w-[300px] lg:w-[350px] opacity-80"
          />
          <img
            src={p2}
            alt="person"
            className="relative left-8 top-10 z-10 w-[250px] sm:w-[300px] lg:w-[350px]"
          />
        </div>

        <div className="bg-[#FC8A06] flex-1 h-full rounded-tl-[200px] lg:rounded-tl-full grid gap-5 place-items-center py-8 px-4 mt-10 lg:mt-0 w-full">
          <Order
            logo={<img src={logo} alt="logo" />}
            text="We’ve Received your order!"
            name="Awaiting Restaurant acceptance"
          />
          <Order
            logo={<img src={logo} alt="logo" />}
            text="Order Accepted!"
            name="Your order will be delivered shortly"
          />
          <Order
            logo={<img src={logo} alt="logo" />}
            text="We’ve Received your order!"
            name="Awaiting Restaurant acceptance"
          />
        </div>
      </div>
    </div>
  );
};

export default Senses;
