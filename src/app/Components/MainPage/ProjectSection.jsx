import { Button, Card, Chip, CloseButton } from "@heroui/react";
import React from "react";
import { BsFiletypeJson } from "react-icons/bs";
import { FaGitAlt } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiBetterauth, SiExpress, SiMongodb } from "react-icons/si";

const ProjectSection = () => {
  return (
    <div id="projects" className="w-11/12 mx-auto">
      <h2 className="text-4xl font-semibold">My Project</h2>
      <div className="flex justify-between items-center mb-5">
        <p className="text-lg max-sm:w-2/3">
          This are the Projects that I have worked on.
        </p>
        <p className="text-lg underline hover:underline-offset-2 cursor-pointer min-w-20">
          View All
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div>
          <Card className="w-full items-stretch md:flex-row">
            <div className="flex flex-1 flex-col gap-3">
              <div className="relative h-full w-full shrink-0 overflow-hidden rounded-2xl sm:h-80 sm:w-full">
                <iframe
                  src="https://skill-swap-client-new.vercel.app/"
                  title="YouTube video player"
                  allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
                  className="absolute top-0 left-0 w-full h-full"
                ></iframe>
              </div>
              <Card.Header className="gap-1">
                <Card.Title className="pr-8">SkillSwap</Card.Title>
                <Card.Description>
                  Lorem ipsum dolor sit amet consectetur. Sed arcu donec id
                  aliquam dolor sed amet faucibus etiam.
                </Card.Description>
              </Card.Header>
              <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-1">
                    <Chip color="success" size="sm">
                      <RiNextjsFill />
                      Next.js
                    </Chip>
                    <Chip color="warning">
                      <SiExpress />
                      Express.js
                    </Chip>
                    <Chip color="accent">
                      <SiMongodb />
                      MongoDB
                    </Chip>
                    <Chip color="success">
                      <FaGitAlt />
                      Git
                    </Chip>
                    <Chip color="success">
                      <SiBetterauth />
                      BetterAuth
                    </Chip>
                    <Chip color="success">
                      <BsFiletypeJson />
                      JWT
                    </Chip>
                  </div>
                  <span className="text-xs text-muted">Live on: Oct 10.</span>
                </div>
                <Button size="sm" variant="secondary">
                  View Details
                </Button>
              </Card.Footer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
