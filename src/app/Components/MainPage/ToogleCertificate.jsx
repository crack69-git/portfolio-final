import { getCPCertificates } from "@/lib/actions/PortfolioGet";
import { Button, Card, CloseButton, Tabs } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdOutlinePreview } from "react-icons/md";

const ToogleCertificate = async () => {
  const data = await getCPCertificates();
  console.log("certificates", data);
  return (
    <div className="my-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {data.map((certificate) => (
        <Card
          className="w-full items-stretch md:flex-row"
          key={certificate._id}
        >
          <div className="flex flex-1 flex-col gap-3">
            <Card.Header className="gap-1 text-left">
              <Card.Title className="text-lg">
                {certificate.certificationName}
              </Card.Title>
              <Card.Description>Session: {certificate.date}</Card.Description>
            </Card.Header>
            <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex  flex-col">
                <span className="text-sm font-medium text-foreground text-start">
                  GPA/Score/Position: {certificate.score}
                </span>
                <span className="text-xs text-muted">
                  {certificate.institute}
                </span>
              </div>
              <Link
                href={certificate.certificationImageLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full sm:w-auto">
                  <MdOutlinePreview />
                  View
                </Button>
              </Link>
            </Card.Footer>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ToogleCertificate;
