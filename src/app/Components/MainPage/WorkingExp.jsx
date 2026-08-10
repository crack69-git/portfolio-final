import React from "react";
import { Card, CardHeader } from "@heroui/react";
import { FaCloudDownloadAlt } from "react-icons/fa";
import Link from "next/link";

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
            <h2 className="max-sm:text-lg text-xl font-semibold">
              Aspiring Full Stack Web Developer
            </h2>
          </CardHeader>
          <div className="p-4">
            <Card
              className="w-full max-w-md mx-auto rounded-xl shadow-lg 
                 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
                 text-white hover:scale-105 transition-transform duration-300"
            >
              <CardHeader className="flex flex-col items-center space-y-2">
                <h2 className="text-2xl font-bold">
                  No Working Experience Yet
                </h2>
              </CardHeader>

              {/* replaced CardBody with div */}
              <div className="flex flex-col items-center space-y-4 p-6">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-4xl">📄</span>
                </div>

                <p className="text-center text-sm leading-relaxed">
                  I am actively seeking opportunities to apply my skills and
                  grow as a developer. If you have any projects or internships
                  available, I would love to hear from you!
                </p>

                <Link
                  href="/Ashutosh_Tanchangya_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <button
                    className="px-6 py-2 rounded-lg bg-white text-indigo-600 font-semibold 
                     shadow hover:bg-indigo-100 transition-colors duration-300 flex items-center gap-2"
                  >
                    <FaCloudDownloadAlt />
                    Download Resume
                  </button>
                </Link>
              </div>
            </Card>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default WorkingExp;
