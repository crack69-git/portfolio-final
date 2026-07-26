import { Button } from "@heroui/react";
import React from "react";
import { AiOutlineProject } from "react-icons/ai";
import { FaCloudDownloadAlt, FaHome, FaUserCircle } from "react-icons/fa";
import { MdWifiCalling3 } from "react-icons/md";
import DrawerSection from "./DrawerSection";

const NavbarSection = () => {
  const links = (
    <>
      <div className="flex gap-1 items-center">
        <FaHome />
        Home
      </div>
      <div className="flex gap-1 items-center">
        <FaUserCircle />
        About
      </div>
      <div className="flex gap-1 items-center">
        <AiOutlineProject />
        Projects
      </div>
      <div className="flex gap-1 items-center">
        <MdWifiCalling3 />
        Contact
      </div>
    </>
  );
  return (
    <div className="border w-11/12 mx-auto mt-4 p-4 bg-mist-900 rounded-lg shadow-md">
      <div className=" flex flex-wrap gap-3  justify-between items-center ">
        <div className="flex gap-4 items-center">
          <div className="min-[1120px]:hidden">
            <DrawerSection />
          </div>
          <h2 className="text-2xl font-bold ">Ashu-Portfolio</h2>
        </div>

        <div className="max-[1120px]:hidden flex gap-15 items-center ">
          {links}
        </div>
        <div>
          <Button
            variant="secondary"
            className="rounded-lg animate__animated animate__pulse animate__infinite"
          >
            <FaCloudDownloadAlt />
            Download Resume
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NavbarSection;
