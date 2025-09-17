import React from "react";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiChevronDown,
} from "react-icons/fi";

function Hero() {
  return (
    <section>
      <nav className="w-full bg-white ">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <img
              src="https://demo.tailgrids.com/templates/shopper/build/src/assets/images/logo/logo.svg"
              alt=""
            />
          </div>

          <ul className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
            <li className=" cursor-pointer ">
              <button className="flex items-center gap-4 bg-gray-200  py-2 px-3 rounded-md">
                {" "}
                All Categrise <FiChevronDown size={16} />
              </button>
            </li>
            <li className="hover:text-blue-500 cursor-pointer">Home</li>
            <li className="hover:text-blue-500 cursor-pointer">Shop</li>
            <li className="hover:text-blue-500 cursor-pointer">Products</li>
            <li className="hover:text-blue-500 cursor-pointer">Accessories</li>
            <li className="hover:text-blue-500 cursor-pointer">Contact</li>
          </ul>

          <div className="flex items-center gap-5 text-gray-700 text-lg">
            <FiSearch className="cursor-pointer hover:text-blue-500 text-2xl" />
            <div className="relative">
              <FiHeart className="  cursor-pointer hover:text-blue-500 text-2xl" />{" "}
              <span className="absolute -right-2 -top-2 w-4 h-4 rounded-full bg-blue-800 text-white flex justify-center text-center text-xs pb-3  ">
                {" "}
                3
              </span>
            </div>{" "}
            <div className="relative">
              <FiShoppingCart className="cursor-pointer hover:text-blue-500 text-2xl " />
              <span className="absolute -right-2 -top-2 w-4 h-4 rounded-full bg-blue-800 text-white flex justify-center text-center text-xs pb-3  ">
                {" "}
                1
              </span>
            </div>
          </div>
        </div>
      </nav>

      <section className="w-full bg-gray-50 gap-5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Text */}
          <div className="flex-1 ">
            <p className="text-blue-600 font-medium mb-3">Start From $299</p>
            <h1 className="text-4xl  font-bold text-gray-900 leading-snug mb-6">
              Ultra HD Quality Bluetooth <br /> Sound Speakers
            </h1>
            <p className="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Vestibulum ornare vestibulum mollis. Nam vitae augue purus.
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-3xl font-semibold hover:bg-blue-700 ">
              Shop Now
            </button>
          </div>

          <div className="flex-1 flex justify-center">
            <img
              src="https://demo.tailgrids.com/templates/shopper/build/src/assets/ecom-images/headers/header-03/image-01.jpg"
              alt=""
              className="w-full max-w-md object-contain"
            />
          </div>
        </div>
      </section>
    </section>
  );
}

export default Hero;
