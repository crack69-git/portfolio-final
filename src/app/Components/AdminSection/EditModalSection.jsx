import { patchCertificates } from "@/lib/actions/patchPortfolio";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  Radio,
  RadioGroup,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";

const EditModalSection = ({ item }) => {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const res = await patchCertificates(item._id, data);
    if (res.acknowledged) {
      toast.success("Certification Updated Successfully");
      setOpen(false);
      router.refresh();
    } else {
      toast.error("Certification Not Updated");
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
              <Modal.Heading>Certification</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                <TextField
                  isRequired
                  name="certificationName"
                  type="text"
                  defaultValue={item?.certificationName}
                >
                  <Label>Certification Name</Label>
                  <Input
                    placeholder="eg. HSC"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <TextField
                  isRequired
                  name="certificationImageLink"
                  type="text"
                  defaultValue={item?.certificationImageLink}
                >
                  <Label>Certification Image Link</Label>
                  <Input
                    placeholder="eg. use imagedb direct Link"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                <TextField
                  isRequired
                  name="date"
                  type="number"
                  defaultValue={item?.date}
                >
                  <Label>Date</Label>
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
                  defaultValue={item?.score}
                >
                  <Label>Points/Position</Label>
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
                  defaultValue={item?.institute}
                >
                  <Label>Institute</Label>
                  <Input
                    placeholder="eg. xyz university"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>
                <RadioGroup defaultValue={item?.section} name="section">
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

export default EditModalSection;
