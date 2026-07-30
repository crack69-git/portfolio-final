"use client";
import { ListBox, Modal } from "@heroui/react";
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Select,
} from "@heroui/react";
import { Rating } from "@mui/material";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { patchStack } from "@/lib/actions/patchPortfolio";
const PatchStack = ({ item, id }) => {
  console.log(item, id);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const res = await patchStack(id, data);
    console.log(res);
    console.log("res", res);
    if (res.acknowledged) {
      toast.success("Stack updated successfully");
      router.refresh();
      setIsOpen(false);
    } else {
      toast.error("Failed to update stack");
    }
  };

  return (
    <>
      <Button variant="secondary" onPress={() => setIsOpen(true)}>
        Edit
      </Button>

      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-[360px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Edit Stack</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Form
                  className="flex w-full flex-col gap-4"
                  onSubmit={onSubmit}
                >
                  <TextField
                    isRequired
                    name="stackName"
                    type="text"
                    defaultValue={item.stackName}
                  >
                    <Label>Stack Name</Label>
                    <Input
                      placeholder="eg: Javascript"
                      className="border border-gray-700"
                    />
                    <FieldError />
                  </TextField>
                  <TextField isRequired type="text">
                    <Label>Experience</Label>
                    <Rating
                      name="experience"
                      defaultValue={item.experience}
                      precision={0.5}
                      className="bg-gray-500 p-2 rounded-2xl"
                    />
                    <FieldError />
                  </TextField>
                  <Select
                    isRequired
                    name="properties"
                    className="w-full"
                    placeholder="Select one"
                    selectedKey={item.properties}
                  >
                    <Label>Properties</Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="frontend" textValue="Frontend">
                          Frontend
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="backend" textValue="Backend">
                          Backend
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="database" textValue="Database">
                          Database
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="security" textValue="Security">
                          Security
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="others" textValue="Others">
                          Others
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  <div className="flex gap-2">
                    <Button type="submit">
                      <Check />
                      Update
                    </Button>
                    <Button type="reset" variant="secondary">
                      Reset
                    </Button>
                  </div>
                </Form>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
};

export default PatchStack;
