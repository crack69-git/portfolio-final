"use client";
import { DeleteEducation } from "@/lib/actions/deletePortfolio";
import { Button, Modal, Table } from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";
import { FaDumpster } from "react-icons/fa";
import { toast } from "react-toastify";
import EditEducationModal from "./EditEducationModal";

const EducationTable = ({ data }) => {
  const router = useRouter();
  const deleteEducation = async (id) => {
    const res = await DeleteEducation(id);
    if (res.acknowledged) {
      toast.success("Education qualification deleted successfully.");
      router.refresh();
    } else {
      toast.error("Failed to delete education qualification.");
    }
  };
  return (
    <Table variant="secondary" className="my-10">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Education Name</Table.Column>
            <Table.Column>Institution</Table.Column>
            <Table.Column>Grade</Table.Column>
            <Table.Column>Session From</Table.Column>
            <Table.Column>Session To</Table.Column>
            <Table.Column>Action</Table.Column>
          </Table.Header>
          <Table.Body>
            {data?.map((education) => (
              <Table.Row key={education._id}>
                <Table.Cell isRowHeader>{education.education}</Table.Cell>
                <Table.Cell>{education.institute}</Table.Cell>
                <Table.Cell>{education.score}</Table.Cell>
                <Table.Cell>{education.dateFrom}</Table.Cell>
                <Table.Cell>{education.dateTo}</Table.Cell>
                <Table.Cell>
                  <div className="flex flex-col gap-2">
                    <EditEducationModal education={education} />
                    <Modal>
                      <Button variant="danger">Delete</Button>
                      <Modal.Backdrop>
                        <Modal.Container>
                          <Modal.Dialog className="sm:max-w-[360px]">
                            <Modal.CloseTrigger />
                            <Modal.Header>
                              <Modal.Icon className="bg-default text-foreground">
                                <FaDumpster className="size-5 text-red-500" />
                              </Modal.Icon>
                              <Modal.Heading>Delete</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body>
                              <p>
                                Are you sure you want to delete this education
                                qualification? This action cannot be undone.
                              </p>
                            </Modal.Body>
                            <Modal.Footer>
                              <Button
                                onClick={() => deleteEducation(education._id)}
                                className="w-full"
                                slot="close"
                                variant="danger"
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

export default EducationTable;
