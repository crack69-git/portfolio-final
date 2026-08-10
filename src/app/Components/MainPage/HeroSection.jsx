import {
  FaCloudDownloadAlt,
  FaLinkedin,
  FaWhatsappSquare,
} from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import Link from "next/link";
import { Button, Chip, Separator } from "@heroui/react";

import HeroImage from "./HeroImage";
import { getAboutMe } from "@/lib/actions/PortfolioGet";
import Image from "next/image";

const HeroSection = async () => {
  const data = await getAboutMe();

  return (
    <div className="w-11/12 mx-auto flex max-[1220px]:flex-col-reverse flex-row justify-center items-center border-b-2 gap-5 py-10">
      <div className="animate__animated animate__fadeInLeft animate__delay-0.5s flex flex-col gap-5 max-sm:gap-3 max-sm:w-full max-sm:items-center max-sm:text-center max-md:text-center max-md:items-center max-md:w-full max-lg:text-center max-lg:items-center max-lg:w-full max-xl:text-center max-xl:items-center max-xl:w-full">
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
        <div className="flex flex-wrap  items-center gap-1 max-sm:text-sm  text-lg mt-8 w-4/5">
          {data[0]?.bio}
        </div>

        <div className=" flex flex-col  gap-1 text-lg mt-8">
          <Link
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${data[0]?.gmail}`}
            className="max-sm:text-sm text-lg"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex  items-center gap-3 ">
                <BiLogoGmail />
                Gmail:{" "}
              </span>
              <span className="text-blue-300 underline">
                tanchangyaashutosh0356
              </span>
            </div>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex flex-wrap items-center gap-3 max-sm:text-sm  text-lg">
              <FaWhatsappSquare />
              Whatsapp: {data[0]?.whatsapp}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex flex-wrap items-center gap-3 max-sm:text-sm  text-lg">
              <FaLinkedin />
              LinkedIn:{" "}
            </p>
            <Link
              href={data[0]?.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 underline max-sm:text-sm "
            >
              Ashutosh Tanchangya
            </Link>
          </div>
        </div>
        <div className="mt-5  ">
          <Link
            href="/Ashutosh_Tanchangya_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <Button
              as="a"
              variant="default"
              className="rounded-lg animate__animated animate__pulse animate__infinite bg-cyan-800 px-4 py-2 text-white"
            >
              <FaCloudDownloadAlt />
              Download Resume
            </Button>
          </Link>
        </div>
      </div>
      <div className="relative animate__animated animate__zoomIn animate__delay-0.5s">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 blur-2xl opacity-70 "></div>
        <Image
          src="/profile.png"
          alt="Hero Image"
          width={400}
          height={400}
          className="relative max-sm:w-56 max-sm:h-66 max-md:w-66 max-md:h-76 w-96 h-106 object-cover rounded-full border bg-sky-800 border-gray-600 shadow-lg "
        />
      </div>
    </div>
  );
};

export default HeroSection;
