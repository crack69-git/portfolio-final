import React from "react";
import LottieAnimation from "../LottieAnimation/LottieAnimation";
import { FaPhoneVolume } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

const HeroSection = () => {
  return (
    <div className="w-11/12 mx-auto  flex justify-center items-center border-b-2 gap-5">
      <div>
        <h2 className="text-9xl leading-20 font-bold">
          Welcome<br></br>
          <span className="text-8xl">To My Portfolio</span>
        </h2>
        <p className="text-lg text-gray-400 text-justify mt-4 w-4/5">
          I am a passionate developer with a love for creating beautiful and
          functional web applications. Bringing ideas to life through code is
          what drives me, and I am always eager to learn and explore new
          technologies. My goal is to build user-friendly experiences that make
          a positive impact on people's lives. With a strong foundation in web
          development and a keen eye for design, I strive to deliver
          high-quality solutions that exceed expectations.
        </p>
        <div className="flex flex-col  gap-4  text-lg mt-8 leading-0.5">
          <div className="flex items-center gap-2">
            <p className="flex items-center gap-1 text-lg">
              <BiLogoGmail />
              Gmail:{" "}
            </p>
            <p>tanchangyaashutosh0356@gmail.com</p>
          </div>
          <div className="flex items-center gap-2">
            <p className="flex items-center gap-1 text-lg">
              <FaPhoneVolume />
              Phone:{" "}
            </p>
            <p>+91 9876543210</p>
          </div>
        </div>
      </div>
      <div className="">
        <LottieAnimation />
      </div>
    </div>
  );
};

export default HeroSection;
