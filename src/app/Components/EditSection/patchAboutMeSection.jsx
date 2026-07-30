"use client";
import { patchAboutMe } from "@/lib/actions/patchPortfolio";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  TextArea,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

const PatchAboutMeSection = ({ data: test }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const res = await patchAboutMe(test[0]._id, data);
    if (res.acknowledged) {
      toast.success("About Me Updated Successfully");
      setOpen(false);
      router.refresh();
    } else {
      toast.error("Something Went Wrong");
      return;
    }
  };

  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Edit About Me <FaPlus />
      </Button>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Add Stack</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Form className="flex flex-col w-full  gap-4" onSubmit={onSubmit}>
                <TextField name="name" type="text" defaultValue={test[0].name}>
                  <Label>Name</Label>
                  <Input placeholder="John Doe" />
                </TextField>
                <TextField
                  name="imageLink"
                  type="text"
                  defaultValue={test[0].imageLink}
                >
                  <Label>Image Link</Label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    variant="secondary"
                  />
                  <FieldError />
                </TextField>
                <TextField
                  name="ResumeLink"
                  type="text"
                  defaultValue={test[0].ResumeLink}
                >
                  <Label>Resume Link</Label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    variant="secondary"
                  />
                  <FieldError />
                </TextField>
                <TextField name="bio" type="text" defaultValue={test[0].bio}>
                  <Label>Bio</Label>
                  <TextArea
                    placeholder="Tell us about yourself..."
                    variant="secondary"
                  />
                </TextField>
                <TextField name="x" type="text" defaultValue={test[0].x}>
                  <Label>X</Label>
                  <Input placeholder="x.gen" />
                </TextField>
                <TextField
                  name="gmail"
                  type="email"
                  defaultValue={test[0].gmail}
                >
                  <Label>Gmail</Label>
                  <Input placeholder="john.doe@example.com" />
                </TextField>
                <TextField
                  name="whatsapp"
                  type="text"
                  defaultValue={test[0].whatsapp}
                >
                  <Label>Whatsapp</Label>
                  <Input placeholder="123-456-7890" />
                </TextField>
                <TextField
                  name="linkedin"
                  type="text"
                  defaultValue={test[0].linkedin}
                >
                  <Label>LinkedIn</Label>
                  <Input placeholder="https://linkedin.com/in/johndoe" />
                </TextField>
                <TextField
                  name="github"
                  type="text"
                  defaultValue={test[0].github}
                >
                  <Label>GitHub</Label>
                  <Input placeholder="https://github.com/johndoe" />
                </TextField>
                <TextField
                  name="facebook"
                  type="text"
                  defaultValue={test[0].facebook}
                >
                  <Label>Facebook</Label>
                  <Input placeholder="https://facebook.com/johndoe" />
                </TextField>
                <TextField
                  name="description"
                  type="text"
                  defaultValue={test[0].description}
                >
                  <Label>Description</Label>
                  <TextArea
                    placeholder="Tell us about yourself..."
                    variant="secondary"
                  />
                </TextField>
                <TextField
                  name="codeforces"
                  type="text"
                  defaultValue={test[0].codeforces}
                >
                  <Label>Codeforces Link</Label>
                  <TextArea
                    placeholder="codeforces Profile Link"
                    variant="secondary"
                  />
                </TextField>
                <TextField
                  name="codechef"
                  type="text"
                  defaultValue={test[0].codechef}
                >
                  <Label>Codechef Link</Label>
                  <TextArea
                    placeholder="codechef Profile Link"
                    variant="secondary"
                  />
                </TextField>
                <TextField
                  name="codeforcesRating"
                  type="number"
                  defaultValue={test[0].codeforcesRating}
                >
                  <Label>Codeforces Rating</Label>
                  <TextArea
                    placeholder="codeforces rating"
                    variant="secondary"
                  />
                </TextField>
                <TextField
                  name="codechefRating"
                  type="number"
                  defaultValue={test[0].codechefRating}
                >
                  <Label>Codechef Rating</Label>
                  <TextArea placeholder="codechef rating" variant="secondary" />
                </TextField>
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
  );
};

export default PatchAboutMeSection;
