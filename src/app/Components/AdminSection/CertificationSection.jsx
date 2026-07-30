"use client";
import { Modal, Label, Radio, RadioGroup } from "@heroui/react";
import React from "react";
import { FaPlus } from "react-icons/fa";
import { Check } from "@gravity-ui/icons";
import { Button, FieldError, Form, Input, TextField } from "@heroui/react";
import { postCertificates } from "@/lib/actions/portfolioPost";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const CertificationSection = () => {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    const res = await postCertificates(data);
    console.log(res, "res");
    if (res.acknowledged) {
      toast.success("Certification Added Successfully");
      setOpen(false);
      router.refresh();
    } else {
      toast.error("Certification Not Added");
    }
  };
  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        <FaPlus />
        Add Certification
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Certification</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                <TextField isRequired name="certificationName" type="text">
                  <Label>Certification Name</Label>
                  <Input
                    placeholder="eg. HSC"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <TextField isRequired name="certificationImageLink" type="text">
                  <Label>Certification Image Link</Label>
                  <Input
                    placeholder="eg. use imagedb direct Link"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField isRequired name="date" type="number">
                  <Label>Date</Label>
                  <Input
                    placeholder="Enter Year"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField isRequired name="score" type="number">
                  <Label>Points/Position</Label>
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
                <RadioGroup defaultValue="Academic" name="secion">
                  <Label>Section</Label>
                  <Radio value="Academic">
                    <Radio.Content>
                      <Radio.Control>
                        <Radio.Indicator className="border border-gray-700  p-1 rounded-full" />
                      </Radio.Control>
                      Academic
                    </Radio.Content>
                  </Radio>
                  <Radio value="Competitive Programming">
                    <Radio.Content>
                      <Radio.Control>
                        <Radio.Indicator className="border border-gray-700  p-1 rounded-full" />
                      </Radio.Control>
                      Competitive Programming
                    </Radio.Content>
                  </Radio>
                  <Radio value="Others">
                    <Radio.Content>
                      <Radio.Control>
                        <Radio.Indicator className="border border-gray-700  p-1 rounded-full" />
                      </Radio.Control>
                      Others
                    </Radio.Content>
                  </Radio>
                </RadioGroup>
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

export default CertificationSection;
