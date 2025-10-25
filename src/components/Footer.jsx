import React from "react";
import logo from "../assets/images/logo.svg"
import Button from "./Button";

const Footer = () => {
  return (
    <footer className="bg-[#F8F9FB] text-[#111] pt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
        <div>
          <img src={logo} alt="" />
          <p className="text-sm mb-4 pt-[15px]">Company #490039–445, Registered with House of Companies.</p>
          <p className="text-xs text-gray-600">Order.uk © 2024, All Rights Reserved.</p>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Get Exclusive Deals in your Inbox</h2>
          <div className="flex">
            <input
              type="email"
              placeholder="youremail@gmail.com"
              className="flex-1 px-3 py-2 rounded-l-md border-gray-300 focus:outline-none text-sm"
            />
            <Button text="Subscribe" />
          </div>
          <p className="text-xs text-gray-500 mt-2">We won’t spam, read our <a href="#" className="underline">email policy</a></p>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Legal Pages</h2>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-orange-500">Terms and Conditions</a></li>
            <li><a href="#" className="hover:text-orange-500">Privacy</a></li>
            <li><a href="#" className="hover:text-orange-500">Cookies</a></li>
            <li><a href="#" className="hover:text-orange-500">Modern Slavery Statement</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold mb-3">Important Links</h2>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-orange-500">Get Help</a></li>
            <li><a href="#" className="hover:text-orange-500">Add your Restaurant</a></li>
            <li><a href="#" className="hover:text-orange-500">Sign up to Deliver</a></li>
            <li><a href="#" className="hover:text-orange-500">Create a Business Account</a></li>
          </ul>
        </div>
      </div>

      <div className="bg-[#0B0E14] text-white text-xs mt-10 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-4">
          <p>© 2024 Order.uk. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-400">Privacy Policy</a>
            <a href="#" className="hover:text-orange-400">Terms</a>
            <a href="#" className="hover:text-orange-400">Pricing</a>
            <a href="#" className="hover:text-orange-400">Do not sell or share my info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
