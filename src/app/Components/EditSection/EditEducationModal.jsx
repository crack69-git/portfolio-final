"use client";

import { patchEducation } from "@/lib/actions/patchPortfolio";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

const EditEducationModal = ({ education }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const res = await patchEducation(education._id, data);
    if (res.acknowledged) {
      toast.success("Education updated successfully!");
      setOpen(false);
      router.refresh();
    } else {
      toast.error("Education not updated!");
      return;
    }
  };
  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Edit
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Edit Qualification</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                <TextField
                  isRequired
                  name="education"
                  type="text"
                  defaultValue={education.education}
                >
                  <Label>Education</Label>
                  <Input
                    placeholder="eg. HSC"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField
                  isRequired
                  name="dateFrom"
                  type="number"
                  defaultValue={education.dateFrom}
                >
                  <Label>Sesion From</Label>
                  <Input
                    placeholder="Enter Year"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField
                  isRequired
                  name="dateTo"
                  type="number"
                  defaultValue={education.dateTo}
                >
                  <Label>Sesion To</Label>
                  <Input
                    placeholder="Enter Year"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField
                  isRequired
                  name="score"
                  type="number"
                  defaultValue={education.score}
                >
                  <Label>Score/GPA/CGPA</Label>
                  <Input
                    placeholder="eg. 5.00"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <TextField
                  isRequired
                  name="institute"
                  type="text"
                  defaultValue={education.institute}
                >
                  <Label>Institute</Label>
                  <Input
                    placeholder="eg. xyz university"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <div className="flex gap-2">
                  <Button type="submit">Post</Button>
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
  );
};

export default EditEducationModal;
