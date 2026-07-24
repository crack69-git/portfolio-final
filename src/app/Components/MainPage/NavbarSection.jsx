import { Button } from "@heroui/react";
import React from "react";
import { AiOutlineProject } from "react-icons/ai";
import { FaHome, FaUserCircle } from "react-icons/fa";
import { MdWifiCalling3 } from "react-icons/md";

const NavbarSection = () => {
  return (
    <div className="border w-11/12 mx-auto mt-4 p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold ">Ashu-Portfolio</h2>
        <div className="flex gap-5">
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
        </div>
        <Button variant="secondary" className="rounded-lg">
          Explore Me
        </Button>
      </div>
    </div>
  );
};

export default NavbarSection;
