import PostProject from "@/app/Components/AdminSection/PostProject";
import { getProjects, getStack } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";

const page = async () => {
  const stack = await getStack();
  const data = await getProjects();
  console.log(data, "data");
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">My Projects</h1>
      <PostProject stack={stack} />
      <Table variant="secondary" className="my-10">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-full">
            <Table.Header>
              <Table.Column isRowHeader>Project Title</Table.Column>
              <Table.Column>Description</Table.Column>
              <Table.Column>Stacks</Table.Column>
              <Table.Column>Links</Table.Column>
              <Table.Column>Submission Date</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {data?.map((project) => (
                <Table.Row key={project._id}>
                  <Table.Cell isRowHeader>{project.projectName}</Table.Cell>
                  <Table.Cell>{project.description}</Table.Cell>
                  <Table.Cell>
                    {project.stacks.map((stack, index) => (
                      <span key={index}>
                        {stack}
                        {index < project.stacks.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </Table.Cell>
                  <Table.Cell>
                    {project.additionalInfo.map((info, index) => (
                      <div key={index}>
                        {info.name}: {info.link}
                        {index < project.additionalInfo.length - 1 ? ", " : ""}
                      </div>
                    ))}
                  </Table.Cell>
                  <Table.Cell>{project.submissionDate}</Table.Cell>
                  <Table.Cell>
                    <div className="flex flex-col gap-2">
                      <Button variant="secondary">Edit</Button>
                      <Button variant="danger">Delete</Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default page;
