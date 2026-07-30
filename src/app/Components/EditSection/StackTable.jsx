"use client";
import { Button, Modal, Table } from "@heroui/react";
import React from "react";
import PatchStack from "./PatchStack";
import { FaStar } from "react-icons/fa";
import { deleteStack } from "@/lib/actions/deletePortfolio";
import { Rocket } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const StackTable = ({ data }) => {
  const router = useRouter();
  const handleDelete = async (id) => {
    const res = await deleteStack(id);
    if (res.acknowledged) {
      toast.success("Stack deleted successfully");
      router.refresh();
    } else {
      toast.error("Failed to delete stack");
      return;
    }
  };
  return (
    <Table variant="secondary" className="my-10">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-full">
          <Table.Header>
            <Table.Column isRowHeader>Language</Table.Column>
            <Table.Column>Experience</Table.Column>
            <Table.Column>Field</Table.Column>
            <Table.Column>Action</Table.Column>
          </Table.Header>
          <Table.Body>
            {data.map((item) => (
              <Table.Row key={item._id}>
                <Table.Cell>{item.stackName}</Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-1 h-full w-full">
                    {item.experience}
                    <FaStar className="text-yellow-400"></FaStar>
                  </div>
                </Table.Cell>
                <Table.Cell>{item.properties}</Table.Cell>
                <Table.Cell>
                  <div className="flex  items-center gap-2">
                    <div>
                      <PatchStack item={item} id={item._id}></PatchStack>
                    </div>
                    <Modal>
                      <Button variant="danger">Delete</Button>
                      <Modal.Backdrop>
                        <Modal.Container>
                          <Modal.Dialog className="sm:max-w-[360px]">
                            <Modal.CloseTrigger />
                            <Modal.Header>
                              <Modal.Icon className="bg-default text-foreground">
                                <Rocket className="size-5" />
                              </Modal.Icon>
                              <Modal.Heading>Delete Stack</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body>
                              <p>
                                Are you sure you want to delete this stack? This
                                action cannot be undone.
                              </p>
                            </Modal.Body>
                            <Modal.Footer>
                              <Button
                                onClick={() => handleDelete(item._id)}
                                className="w-full"
                                slot="close"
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

export default StackTable;
