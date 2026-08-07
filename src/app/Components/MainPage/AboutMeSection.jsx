import Image from "next/image";
import React from "react";
import { RiNextjsFill } from "react-icons/ri";
import {
  SiBetterauth,
  SiCodechef,
  SiCodeforces,
  SiExpress,
  SiMongodb,
} from "react-icons/si";
import StatsCard from "./StatSection";
import { Separator } from "@heroui/react";
import Link from "next/link";
import { getAboutMe, getProjects } from "@/lib/actions/PortfolioGet";
const AboutMeSection = async () => {
  const data = await getAboutMe();
  const project = await getProjects();
  return (
    <div
      id="about-me"
      className={`w-4/5  mx-auto flex max-[960px]:flex-col flex-row-reverse mt-10 p-10 gap-5  bg-[#e0f2fe]/10 backdrop-blur-md mb-5 rounded-2xl shadow-lg items-center `}
    >
      <Image
        src={data[0]?.imageLink}
        alt="profile"
        width={300}
        height={200}
        className="rounded-lg border"
      />

      <div className="w-full max-[960px]:w-11/12 lg:w-3/5 mx-auto">
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p className="max-sm:text-[16px] text-lg text-gray-300 ">
          {data[0]?.description}
        </p>
        <h2 className="max-sm:text-[16px] text-lg font-bold mt-4 my-2">
          Core Skills:
        </h2>
        <div className="max-sm:text-[14px] flex flex-wrap gap-2 mt-2">
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
            <RiNextjsFill />
            Next.js
          </span>
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
            <SiExpress />
            Express.js
          </span>
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
            <SiMongodb />
            MongoDB
          </span>
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
            <SiBetterauth />
            BetterAuth
          </span>
        </div>
        <Separator orientation="horizontal" className="my-4 bg-gray-600" />
        <div className="mt-3">
          <h4 className="text-lg font-bold">Programming Profiles:</h4>
          <p className="flex flex-wrap items-center gap-2">
            <SiCodeforces />
            Codeforces:{" "}
            <Link
              href={data[0]?.codeforces}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-blue-300 hover:underline">
                tanchangyaashutosh0356
              </span>
            </Link>
          </p>

          <p className="flex flex-wrap items-center gap-2">
            <SiCodechef />
            CodeChef:{" "}
            <Link
              href={data[0]?.codechef}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-blue-300 hover:underline">crack_git</span>
            </Link>
          </p>
        </div>
        <StatsCard data={data} project={project} />
      </div>
    </div>
  );
};

export default AboutMeSection;
