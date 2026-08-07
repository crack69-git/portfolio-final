import React from "react";
import EducationTimeline from "./EducationTimeline";
import { GraduationCap } from "lucide-react";
import { getEducation } from "@/lib/actions/PortfolioGet";
import { FaUserGraduate } from "react-icons/fa";

const EducationQualification = async () => {
  const educationData = await getEducation();

  return (
    <div className="border max-sm:w-11/12 w-3/5 mx-auto bg-mist-800 rounded-lg">
      <div className="flex flex-col items-center justify-center gap-8 py-16">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold flex items-center justify-center gap-4 ">
            <FaUserGraduate />
            Education Qualification
          </h2>
        </div>
        <div>
          <EducationTimeline educationData={educationData} />
        </div>
      </div>
    </div>
  );
};

export default EducationQualification;
