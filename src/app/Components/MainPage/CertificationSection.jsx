import { Button, Card, CloseButton } from "@heroui/react";
import React from "react";
import ToogleCertificate from "./ToogleCertificate";
import { PiCertificateFill } from "react-icons/pi";

const CertificationSection = () => {
  return (
    <div className="text-center mt-10 w-11/12 mx-auto border-t-8 border-b-8 p-4 rounded-lg shadow-md">
      <h2 className="text-4xl font-semibold flex items-center text-center justify-center gap-2 mb-5">
        <PiCertificateFill />
        Certification
      </h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, ipsum.
      </p>
      <ToogleCertificate />
    </div>
  );
};

export default CertificationSection;
