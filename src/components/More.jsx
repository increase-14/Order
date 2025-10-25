import React from "react";
import logo from "../assets/images/logo.svg";
import person from "../assets/images/person.svg";
import bgImg from "../assets/images/per1.svg";
import bgImg2 from "../assets/images/per2.svg";
import Button from "./Button";

const More = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="mt-[50px] flex justify-center w-full px-4">
        <div className="bg-[#E0E1DC] w-full max-w-[1200px] h-auto rounded-xl flex flex-col md:flex-row justify-around items-center p-6">
          <img src={person} alt="person" className="w-[300px] md:w-[400px]" />
          <div className="pt-6 md:pt-[100px] text-center md:text-left">
            <div className="flex justify-center md:justify-start items-center">
              <img src={logo} alt="logo" className="w-[60px] md:w-[80px]" />
              <h1 className="text-[40px] md:text-[50px] text-[#03081F] ml-2">
                is more
              </h1>
            </div>
            <h1 className="text-[40px] md:text-[54px] mt-2 leading-tight">
              <span className="text-[#FC8A06]">Personalised</span> & Instant
            </h1>
            <h2 className="text-[18px] md:text-[24px] text-[#03081F] mt-3">
              Download the Order.uk app for faster ordering
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-center gap-6 mt-[50px] px-4 w-full max-w-[1200px]">
        <div
          className="w-full lg:w-1/2 h-[400px] rounded-xl bg-cover bg-center flex flex-col justify-center items-start p-8 text-white"
          style={{ backgroundImage: `url(${bgImg})` }}
        >
          <h3 className="text-[#FC8A06] text-lg mb-2">Signup as a business</h3>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Partner with us
          </h1>
          <Button text="Get Started" />
        </div>

        <div
          className="w-full lg:w-1/2 h-[400px] rounded-xl bg-cover bg-center flex flex-col justify-center items-start p-8 text-white"
          style={{ backgroundImage: `url(${bgImg2})` }}
        >
          <h3 className="text-[#FC8A06] text-lg mb-2">Signup as a business</h3>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Partner with us
          </h1>
          <Button text="Get Started" />
        </div>
      </div>

      <div className="w-full max-w-[1200px] mt-[70px] px-4">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">
          Know more about us!
        </h1>

        <div className="bg-[#0B0B22] text-white rounded-2xl flex flex-col md:flex-row">
          <div className="flex flex-col justify-center gap-4 bg-[#0B0B22] text-white p-6 md:w-[40%] rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
            <button className="bg-[#FC8A06] text-[#0B0B22] font-semibold px-4 py-2 rounded-full w-fit">
              How does Order.UK work?
            </button>
            <p>What payment methods are accepted?</p>
            <p>Can I track my order in real-time?</p>
            <p>Are there any special discounts or promotions available?</p>
            <p>Is Order.UK available in my area?</p>
          </div>

          <div className="flex flex-col justify-center p-6 md:w-[60%]">
            <div className="flex flex-col sm:flex-row justify-around gap-6">
              <div className="bg-[#16162E] rounded-xl p-4 flex flex-col items-center text-center w-full sm:w-[30%]">
                <div className="w-12 h-12 bg-[#FC8A06] rounded-full mb-2"></div>
                <h2 className="font-bold text-lg mb-1">Place an Order</h2>
                <p className="text-gray-300 text-sm">
                  Place order through our website or mobile app
                </p>
              </div>

              <div className="bg-[#16162E] rounded-xl p-4 flex flex-col items-center text-center w-full sm:w-[30%]">
                <div className="w-12 h-12 bg-[#FC8A06] rounded-full mb-2"></div>
                <h2 className="font-bold text-lg mb-1">Track Progress</h2>
                <p className="text-gray-300 text-sm">
                  Track your order status with delivery time
                </p>
              </div>

              <div className="bg-[#16162E] rounded-xl p-4 flex flex-col items-center text-center w-full sm:w-[30%]">
                <div className="w-12 h-12 bg-[#FC8A06] rounded-full mb-2"></div>
                <h2 className="font-bold text-lg mb-1">Get your Order!</h2>
                <p className="text-gray-300 text-sm">
                  Receive your order at a lighting fast speed!
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-sm text-center mt-6">
              Order.UK simplifies the food ordering process. Browse our menu,
              select your favorite dishes, and checkout. Your meal will be on
              its way to your doorstep in no time!
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1200px] bg-[#FC8A06] text-white grid grid-cols-2 md:grid-cols-4 text-center rounded-lg mt-12 mb-[80px]">
        <div className="p-6 border-b md:border-b-0 md:border-r border-[#ffffff50]">
          <h2 className="text-3xl font-bold">546+</h2>
          <p>Registered Riders</p>
        </div>
        <div className="p-6 border-b md:border-b-0 md:border-r border-[#ffffff50]">
          <h2 className="text-3xl font-bold">789,900+</h2>
          <p>Orders Delivered</p>
        </div>
        <div className="p-6 border-b md:border-b-0 md:border-r border-[#ffffff50]">
          <h2 className="text-3xl font-bold">690+</h2>
          <p>Restaurants Partnered</p>
        </div>
        <div className="p-6">
          <h2 className="text-3xl font-bold">17,457+</h2>
          <p>Food items</p>
        </div>
      </div>
    </div>
  );
};

export default More;
