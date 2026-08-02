import { Button, Table } from "@heroui/react";
import React from "react";
import EditModalProject from "./EditModalProject";

const PatchProject = ({ data }) => {
  return (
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
                    <EditModalProject project={project} />
                    <Button variant="danger">Delete</Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default PatchProject;
