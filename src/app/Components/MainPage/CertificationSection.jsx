import { Button, Card, CloseButton } from "@heroui/react";
import React from "react";
import ToogleCertificate from "./ToogleCertificate";

const CertificationSection = () => {
  return (
    <div className="text-center mt-10 w-11/12 mx-auto border-t-8 border-b-8 p-4 rounded-lg shadow-md">
      <h2 className="text-4xl font-semibold">Certification Section</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, ipsum.
      </p>
      <ToogleCertificate />
    </div>
  );
};

export default CertificationSection;
