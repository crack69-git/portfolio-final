"use client";
import { Button, Modal, Table } from "@heroui/react";
import React from "react";
import { ImBin } from "react-icons/im";
import { deleteProjects } from "@/lib/actions/deletePortfolio";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const PatchProject = ({ data }) => {
  console.log("project", data);
  const router = useRouter();
  const handleDeleteProject = async (id) => {
    const res = await deleteProjects(id);
    if (res.acknowledged) {
      toast.success("Project deleted successfully");
      router.refresh();
    } else {
      toast.error("Failed to delete project");
    }
  };
  return (
    <Table variant="secondary" className="my-10">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-full">
          <Table.Header>
            <Table.Column isRowHeader>Project Title</Table.Column>
            <Table.Column>Description</Table.Column>
            <Table.Column>Challenges</Table.Column>
            <Table.Column>Improvements</Table.Column>
            <Table.Column>Stacks</Table.Column>
            <Table.Column>Links</Table.Column>
            <Table.Column>Submission Date</Table.Column>
            <Table.Column>Action</Table.Column>
          </Table.Header>
          <Table.Body>
            {data?.map((project) => (
              <Table.Row key={project._id}>
                <Table.Cell isRowHeader>{project.projectName}</Table.Cell>
                <Table.Cell>
                  <p className="line-clamp-4">{project.description}</p>
                </Table.Cell>
                <Table.Cell>
                  <p className="line-clamp-4">{project.challenges}</p>
                </Table.Cell>
                <Table.Cell>
                  <p className="line-clamp-4">{project.improvements}</p>
                </Table.Cell>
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
                    {/* <EditModalProject project={project} /> */}
                    <Modal>
                      <Button variant="danger">Delete</Button>
                      <Modal.Backdrop>
                        <Modal.Container>
                          <Modal.Dialog className="sm:max-w-[360px]">
                            <Modal.CloseTrigger />
                            <Modal.Header>
                              <Modal.Icon className="bg-default text-foreground">
                                <ImBin className="text-red-500" />
                              </Modal.Icon>
                              <Modal.Heading>Delete Project</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body>
                              <p>
                                Are you sure you want to delete this project?
                                This action cannot be undone.
                              </p>
                            </Modal.Body>
                            <Modal.Footer>
                              <Button
                                className="w-full"
                                slot="close"
                                variant="danger"
                                onClick={() => handleDeleteProject(project._id)}
                              >
                                Delete
                              </Button>
                            </Modal.Footer>
                          </Modal.Dialog>
                        </Modal.Container>
                      </Modal.Backdrop>
                    </Modal>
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
