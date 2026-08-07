import { Chip } from "@heroui/react";
import React from "react";
import { FaDatabase, FaGitAlt, FaNodeJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiBetterauth, SiExpress, SiMongodb } from "react-icons/si";
import { VscDeveloperTools, VscVscode } from "react-icons/vsc";
import BorderGlow from "../ReactBits/BorderGlow";
import { MdOutlineSecurity } from "react-icons/md";
import { BsFiletypeJson } from "react-icons/bs";
import {
  getBackendSkills,
  getDatabase,
  getFrontendSkills,
  getOthers,
  getSecurity,
} from "@/lib/actions/PortfolioGet";
import { GiStack } from "react-icons/gi";

const TechStackSection = async () => {
  const frontend = await getFrontendSkills();
  const backend = await getBackendSkills();
  const database = await getDatabase();
  const security = await getSecurity();
  const others = await getOthers();

  console.log("Backend Skills:", others);
  return (
    <div className="bg-gray-900 py-10 mb-10">
      <div className="mt-10 w-11/12 mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-semibold mb-3 flex items-center justify-center gap-2">
            <GiStack />
            Tech Stack
          </h2>
          <p className="max-sm:w-11/12 w-4/5 text-center mx-auto text-lg leading-6 text-gray-300 mb-10">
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
              borderRadius={17}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  {frontend.map((skill) => (
                    <Chip key={skill._id} color="primary">
                      {skill.stackName}
                    </Chip>
                  ))}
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
              borderRadius={17}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  {backend.map((skill) => (
                    <Chip key={skill._id} color="warning">
                      {skill.stackName}
                    </Chip>
                  ))}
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
              borderRadius={17}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  {database.map((skill) => (
                    <Chip key={skill._id} color="accent" className="">
                      {skill.stackName}
                    </Chip>
                  ))}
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
              borderRadius={17}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  {security.map((skill) => (
                    <Chip key={skill._id} color="danger">
                      {skill.stackName}
                    </Chip>
                  ))}
                </div>
              </div>
            </BorderGlow>
          </div>
          <div>
            <p className="flex items-center gap-2 text-lg font-semibold mb-2">
              <VscDeveloperTools />
              Other Tools
            </p>
            <BorderGlow
              edgeSensitivity={14}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={17}
              glowRadius={60}
              glowIntensity={0.8}
              coneSpread={35}
              animated
              colors={["#c084fc", "#f472b6", "#38bdf8"]}
            >
              <div style={{ padding: "15px" }}>
                <div className="flex flex-wrap gap-2">
                  {others.map((skill) => (
                    <Chip key={skill._id} color="success">
                      {skill.stackName}
                    </Chip>
                  ))}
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
