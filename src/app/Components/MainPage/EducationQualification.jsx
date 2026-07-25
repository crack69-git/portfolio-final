import React from "react";
import EducationTimeline from "./EducationTimeline";
import { GraduationCap } from "lucide-react";

const EducationQualification = () => {
  return (
    <div className="border w-3/5 mx-auto bg-mist-800 rounded-lg">
      <div className="flex flex-col items-center justify-center gap-8 py-16">
        <div>
          <h2 className="text-4xl font-bold flex items-center gap-4 ">
            <GraduationCap className="w-20 h-20" />
            Education Qualification
          </h2>
        </div>
        <div>
          <EducationTimeline />
        </div>
      </div>
    </div>
  );
};

export default EducationQualification;
