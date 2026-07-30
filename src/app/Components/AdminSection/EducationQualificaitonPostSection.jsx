"use client";
import { Modal, Calendar, DateField, DatePicker, Label } from "@heroui/react";
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Check } from "@gravity-ui/icons";
import { Button, FieldError, Form, Input, TextField } from "@heroui/react";
import { postEducation } from "@/lib/actions/portfolioPost";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const EducationPost = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const res = await postEducation(data);
    console.log(res, "res");
    if (res.acknowledged) {
      toast.success("Education posted successfully!");
      setOpen(false);
      router.refresh();
    } else {
      toast.error("Education not posted!");
      return;
    }
  };
  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        <FaPlus />
        Add Qualification
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Education Qualification</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                <TextField isRequired name="education" type="text">
                  <Label>Education</Label>
                  <Input
                    placeholder="eg. HSC"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField isRequired name="dateFrom" type="number">
                  <Label>Sesion From</Label>
                  <Input
                    placeholder="Enter Year"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField isRequired name="dateTo" type="number">
                  <Label>Sesion To</Label>
                  <Input
                    placeholder="Enter Year"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField isRequired name="score" type="number">
                  <Label>Score/GPA/CGPA</Label>
                  <Input
                    placeholder="eg. 5.00"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <TextField isRequired name="institute" type="text">
                  <Label>Institute</Label>
                  <Input
                    placeholder="eg. xyz university"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <div className="flex gap-2">
                  <Button type="submit">
                    <Check />
                    Post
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
  );
};

export default EducationPost;
