import React from "react";

import { FaLinkedin, FaWhatsappSquare } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import Link from "next/link";
import { Chip, Separator } from "@heroui/react";

import HeroImage from "./HeroImage";
import { getAboutMe } from "@/lib/actions/PortfolioGet";

const HeroSection = async () => {
  const data = await getAboutMe();
  console.log("About Me Data:", data);
  return (
    <div className="w-11/12 mx-auto flex max-[1220px]:flex-col-reverse flex-row justify-center items-center border-b-2 gap-5 py-10">
      <div className="animate__animated animate__fadeInLeft animate__delay-0.5s">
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

        <h2 className="text-6xl md:text-8xl lg:text-9xl max-sm:leading-10 leading-20 font-bold">
          Welcome<br></br>
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-blue-300">
            To My Portfolio
          </span>
        </h2>

        {/* --- FIXED SECTION BELOW: Added h-5 to Separators --- */}
        <div className="flex flex-wrap  items-center gap-1 text-lg mt-8 w-4/5">
          {data[0]?.bio}
        </div>

        <div className="flex flex-col max-md:justify-center max-md:items-center gap-1 text-lg mt-8">
          <Link
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${data[0]?.gmail}`}
            className="flex items-center gap-3 text-lg"
          >
            <BiLogoGmail />
            <span>Gmail:</span>
            <span className="text-blue-300 underline">{data[0]?.gmail}</span>
          </Link>
          <div className="flex items-center gap-2">
            <p className="flex items-center gap-3 text-lg">
              <FaWhatsappSquare />
              Whatsapp:{" "}
            </p>
            <p>{data[0]?.whatsapp}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex items-center gap-3 text-lg">
              <FaLinkedin />
              LinkedIn:{" "}
            </p>
            <Link
              href={data[0]?.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 underline"
            >
              Ashutosh Tanchangya
            </Link>
          </div>
        </div>
      </div>
      <div className="animate__animated animate__zoomIn animate__delay-0.5s">
        <HeroImage />
      </div>
    </div>
  );
};

export default HeroSection;
