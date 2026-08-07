import React from "react";
import CustomizedTimeline from "./TimelineSection";
import { Card, CardHeader } from "@heroui/react";
import { MdOutlineHomeWork } from "react-icons/md";

const WorkingExp = () => {
  return (
    <div className="w-11/12 mx-auto y-10 flex max-sm:flex-col items-center justify-center gap-5">
      <div>
        <h2 className="text-5xl font-semibold text-center flex items-start gap-2">
          Working<br></br> Experience
        </h2>
      </div>
      <div className="max-sm:w-11/12 max-lg:w-11/12 w-1/2 text-lg">
        <Card className="max-w-md mx-auto shadow-lg">
          <CardHeader className="flex flex-col items-start gap-1">
            <h2 className="text-xl font-semibold">
              Aspiring Full Stack Web Developer
            </h2>
            <p className="text-sm text-gray-500">Front-end & Back-end</p>
          </CardHeader>
          <div className="p-4">
            <p className="text-gray-300 leading-relaxed text-justify">
              No working experience yet, but I have worked on several projects
              and have gained valuable experience in web development, including
              front-end and back-end development, database management, and
              deployment. I am eager to apply my skills and knowledge in a
              professional setting and continue to grow as a developer.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default WorkingExp;
