import { Button } from "@heroui/react";
import React from "react";
import { AiOutlineProject } from "react-icons/ai";
import { FaCloudDownloadAlt, FaHome, FaUserCircle } from "react-icons/fa";
import { MdWifiCalling3 } from "react-icons/md";
import DrawerSection from "./DrawerSection";

import Link from "next/link";
import NavLink from "./NavLink";
import { getAboutMe } from "@/lib/actions/PortfolioGet";

const NavbarSection = async () => {
  const links = (
    <>
      <NavLink href="/">
        <FaHome />
        Home
      </NavLink>

      <NavLink href="/#about-me">
        <FaUserCircle />
        About
      </NavLink>
      <NavLink href="/#projects">
        <AiOutlineProject />
        Projects
      </NavLink>
      <NavLink href="/#contact">
        <MdWifiCalling3 />
        Contact
      </NavLink>
    </>
  );
  const res = await getAboutMe();
  return (
    <div className="animate__animated  animate__fadeInDown animate__delay-0.5s border w-11/12 mx-auto mt-4 p-4 bg-mist-900 rounded-lg shadow-md">
      <div className=" flex flex-wrap gap-3  justify-between items-center ">
        <div className="flex gap-4 items-center">
          <div className="min-[1120px]:hidden">
            <DrawerSection links={links} />
          </div>
          <h2 className="text-2xl font-bold ">Ashu-Portfolio</h2>
        </div>

        <div className="max-[1120px]:hidden flex gap-15 items-center ">
          {links}
        </div>
        <div>
          <Link
            href={res[0].ResumeLink}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <Button
              as="a"
              variant="secondary"
              className="rounded-lg animate__animated animate__pulse animate__infinite"
            >
              <FaCloudDownloadAlt />
              Download Resume
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NavbarSection;
