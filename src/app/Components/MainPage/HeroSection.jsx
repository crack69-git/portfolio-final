import React from "react";
import LottieAnimation from "../LottieAnimation/LottieAnimation";
import { FaLinkedin, FaWhatsappSquare } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import Link from "next/link";
import { Chip, Separator } from "@heroui/react";

const HeroSection = () => {
  return (
    <div className="w-11/12 mx-auto flex max-[1220px]:flex-col-reverse flex-row justify-center items-center border-b-2 gap-5 py-10">
      <div>
        <Chip
          size="lg"
          variant="flat"
          color="primary"
          className="mb-5 relative"
        >
          <span className="absolute left-2 top-1.5 flex h-4 w-4 ">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-background bg-success" />
          </span>
          <span className="ml-5">Open for Work Opportunities</span>
        </Chip>

        <h2 className="max-lg:text-center text-6xl md:text-8xl lg:text-9xl max-sm:leading-10 leading-20 font-bold">
          Welcome<br></br>
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            To My Portfolio
          </span>
        </h2>

        {/* --- FIXED SECTION BELOW: Added h-5 to Separators --- */}
        <div className="flex flex-wrap max-lg:justify-center items-center gap-1 text-lg mt-8">
          <p>Computer Science & Engineering student</p>
          <Separator orientation="vertical" className="mx-3 h-5 bg-gray-400" />
          <p>MERN Stack Developer</p>
          <Separator orientation="vertical" className="mx-3 h-5 bg-gray-400" />
          <p>Competitive Programmer</p>
          <Separator orientation="vertical" className="mx-3 h-5 bg-gray-400" />
          <p>Enthusiast in Full-Stack Development</p>
        </div>

        <div className="flex flex-col max-md:justify-center max-md:items-center gap-1 text-lg mt-8">
          <div className="flex flex-wrap items-center gap-2 max-sm:mb-3">
            <p className="flex items-center gap-3 text-lg">
              <BiLogoGmail />
              Gmail:{" "}
            </p>
            <p>tanchangyaashutosh0356@gmail.com</p>
          </div>
          <div className="flex items-center gap-2">
            <p className="flex items-center gap-3 text-lg">
              <FaWhatsappSquare />
              Whatsapp:{" "}
            </p>
            <p>+91 9876543210</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex items-center gap-3 text-lg">
              <FaLinkedin />
              LinkedIn:{" "}
            </p>
            <Link
              href="https://www.linkedin.com/in/ashutoshtanchangya/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 underline"
            >
              Ashutosh Tanchangya
            </Link>
          </div>
        </div>
      </div>
      <div>{/* <LottieAnimation /> */}</div>
    </div>
  );
};

export default HeroSection;
