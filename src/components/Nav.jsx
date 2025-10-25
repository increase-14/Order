import React from "react";
import loc from "../assets/images/loc.svg";
import shop from "../assets/images/shop.svg";
import i2 from "../assets/images/i2.svg";
import logo from "../assets/images/logo.svg";
import menu from "../assets/images/menu.svg";
import Button from "./Button";

const Nav = () => {
  return (
    <div>
      <div className="w-full bg-[#FAFAFA] flex justify-center">
        <nav className="flex flex-wrap justify-between items-center gap-4 w-[90%] py-3 px-4 rounded-b-xl border-b border-[#FC8A06]">
          <div className="text-center md:text-left w-full md:w-auto">
            <h1 className="text-sm md:text-base">
              Get 5% Off your first order,
              <span className="text-[#FC8A06] font-semibold">
                Promo: ORDER5
              </span>
            </h1>
          </div>

          <div className="flex items-center justify-center gap-2 w-full md:w-auto text-sm md:text-base text-center">
            <img src={loc} alt="location" className="w-5 h-5" />
            <h1>
              Regent Street, A4, A4201, London{" "}
              <span className="text-[#FC8A06] font-semibold cursor-pointer">
                Change Location
              </span>
            </h1>
          </div>

          <div className="flex items-center justify-between bg-[#028643] rounded-xl w-full sm:w-[350px] md:w-[400px] h-[60px] p-3">
            <img src={shop} alt="shop" className="w-6 h-6" />
            <h1 className="text-white text-sm sm:text-base md:text-lg font-medium">
              23 Items
            </h1>
            <h1 className="text-white text-sm sm:text-base md:text-lg font-medium">
              GBP 79.89
            </h1>
            <img src={i2} alt="cart" className="w-5 h-5" />
          </div>
        </nav>
      </div>

      <div className="flex justify-between items-center mt-[30px] w-[90%] mx-auto">
        <img src={logo} alt="logo" className="w-[130px]" />

        <div className="hidden md:flex gap-[50px] items-center">
          <Button text="Home" />
          <h1 className="cursor-pointer hover:text-[#FC8A06]">Browse Menu</h1>
          <h1 className="cursor-pointer hover:text-[#FC8A06]">
            Special Offers
          </h1>
          <h1 className="cursor-pointer hover:text-[#FC8A06]">Restaurants</h1>
          <h1 className="cursor-pointer hover:text-[#FC8A06]">Track Order</h1>
          <Button text="Login/Signup" />
        </div>

        <div className="md:hidden">
          <img src={menu} alt="menu" className="w-[30px] cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Nav;
