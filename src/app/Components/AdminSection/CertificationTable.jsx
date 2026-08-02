"use client";
import { deleteCertificates } from "@/lib/actions/deletePortfolio";
import { Button, Modal, Table } from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from "react-toastify";
import EditModalSection from "./EditModalSection";

const CertificationTable = ({ data }) => {
  const router = useRouter();
  const handleDelete = async (id) => {
    const res = await deleteCertificates(id);
    if (res.acknowledged) {
      toast.success("Certification deleted successfully");
      router.refresh();
    } else {
      toast.error("Failed to delete certification.");
      return;
    }
  };
  return (
    <Table variant="secondary" className="my-10">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Certification Name</Table.Column>
            <Table.Column>Institute</Table.Column>
            <Table.Column>Score</Table.Column>
            <Table.Column>Date</Table.Column>
            <Table.Column>Section</Table.Column>
            <Table.Column>Actions</Table.Column>
          </Table.Header>
          <Table.Body>
            {data?.map((item) => (
              <Table.Row key={item._id}>
                <Table.Cell isRowHeader>{item.certificationName}</Table.Cell>
                <Table.Cell>{item.institute}</Table.Cell>
                <Table.Cell>{item.score}</Table.Cell>
                <Table.Cell>{item.date}</Table.Cell>
                <Table.Cell>{item.section}</Table.Cell>
                <Table.Cell>
                  <EditModalSection item={item} />
                  <Modal>
                    <Button variant="danger" size="sm">
                      Delete
                    </Button>
                    <Modal.Backdrop>
                      <Modal.Container>
                        <Modal.Dialog className="sm:max-w-[360px]">
                          <Modal.CloseTrigger />
                          <Modal.Header>
                            <Modal.Icon className="bg-default text-foreground">
                              <RiDeleteBin6Line className="text-red-500" />
                            </Modal.Icon>
                            <Modal.Heading>Delete Certification</Modal.Heading>
                          </Modal.Header>
                          <Modal.Body>
                            <p>
                              Are you sure you want to delete this
                              certification? This action cannot be undone.
                            </p>
                          </Modal.Body>
                          <Modal.Footer>
                            <Button
                              className="w-full"
                              slot="close"
                              variant="danger"
                              onClick={() => {
                                handleDelete(item._id);
                              }}
                            >
                              Delete
                            </Button>
                          </Modal.Footer>
                        </Modal.Dialog>
                      </Modal.Container>
                    </Modal.Backdrop>
                  </Modal>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default CertificationTable;
