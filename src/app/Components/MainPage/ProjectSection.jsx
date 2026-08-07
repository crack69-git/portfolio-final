import { getProjects } from "@/lib/actions/PortfolioGet";
import { Button, Card, Chip, CloseButton } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { BsFiletypeJson } from "react-icons/bs";
import { FaGitAlt } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiBetterauth, SiExpress, SiMongodb } from "react-icons/si";

const ProjectSection = async () => {
  const projects = await getProjects();
  console.log("Projects:", projects);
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
        {projects.map((project) => (
          <div key={project._id}>
            <Card className="w-full items-stretch md:flex-row">
              <div className="flex flex-1 flex-col gap-3">
                <Card.Header className="gap-1">
                  <Card.Title className="pr-8">
                    {project.projectName}
                  </Card.Title>
                  <Card.Description className="line-clamp-3">
                    {project.description}
                  </Card.Description>
                </Card.Header>
                <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-1">
                      {project.stacks.map((stack, index) => (
                        <Chip key={index} color="primary">
                          {stack}
                        </Chip>
                      ))}
                    </div>
                    <span className="text-xs text-muted">
                      Live on: {project.submissionDate}
                    </span>
                  </div>
                  <Link
                    href={`/api/project-details/${project._id}`}
                    className="w-full sm:w-auto"
                  >
                    <Button size="sm" variant="secondary">
                      View Details
                    </Button>
                  </Link>
                </Card.Footer>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectSection;
