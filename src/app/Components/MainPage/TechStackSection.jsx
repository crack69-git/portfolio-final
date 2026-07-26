import { Card, Chip } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { AiFillHtml5 } from "react-icons/ai";
import { FaDatabase, FaGitAlt, FaNodeJs, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiNextjsFill, RiNodejsLine, RiTailwindCssFill } from "react-icons/ri";
import { SiBetterauth, SiExpress, SiMongodb } from "react-icons/si";
import { VscDeveloperTools, VscVscode } from "react-icons/vsc";
import BorderGlow from "../ReactBits/BorderGlow";
import { MdOutlineSecurity } from "react-icons/md";
import { BsFiletypeJson } from "react-icons/bs";

const TechStackSection = () => {
  return (
    <div className="bg-gray-900 py-10 mb-10">
      <div className="mt-10 w-11/12 mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-semibold mb-3">Tech Stack</h2>
          <p className="max-sm:w-11/12 w-3/5 mx-auto text-lg leading-4 text-gray-300 mb-10">
            This is a showcase of the technologies and tools I use to build
            modern web applications. From frontend frameworks to backend
            solutions, I leverage a diverse set of skills to create efficient
            and scalable applications. Each technology in my stack has been
            carefully selected to ensure optimal performance, maintainability,
            and user experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <FaReact />
              Frontend
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={37}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  <Chip color="accent">
                    <AiFillHtml5 />
                    HTML
                  </Chip>
                  <Chip color="accent">
                    <IoLogoJavascript />
                    JavaScript
                  </Chip>
                  <Chip color="accent">
                    <FaReact />
                    React
                  </Chip>
                  <Chip color="accent">
                    <RiNextjsFill />
                    Next.js
                  </Chip>
                </div>
              </div>
            </BorderGlow>
          </div>
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <FaNodeJs />
              Backend
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={37}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  <Chip color="warning">
                    <RiNodejsLine />
                    Node.js
                  </Chip>
                  <Chip color="warning">
                    <SiExpress />
                    Express.js
                  </Chip>
                </div>
              </div>
            </BorderGlow>
          </div>
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <FaDatabase />
              Database
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={37}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  <Chip color="accent">
                    <SiMongodb />
                    MongoDB
                  </Chip>
                  <Chip color="accent">
                    <SiExpress />
                    Express.js
                  </Chip>
                </div>
              </div>
            </BorderGlow>
          </div>
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <VscDeveloperTools />
              Styling & Tools
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={37}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  <Chip color="success">
                    <RiTailwindCssFill />
                    Tailwind CSS
                  </Chip>
                  <Chip color="success">
                    <VscVscode />
                    VS Code
                  </Chip>
                  <Chip color="success">
                    <FaGitAlt />
                    Git
                  </Chip>
                </div>
              </div>
            </BorderGlow>
          </div>
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <MdOutlineSecurity />
              Security & Authentication
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={37}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  <Chip color="danger">
                    <SiBetterauth />
                    BetterAuth
                  </Chip>
                  <Chip color="danger">
                    <BsFiletypeJson />
                    JWT
                  </Chip>
                </div>
              </div>
            </BorderGlow>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackSection;
