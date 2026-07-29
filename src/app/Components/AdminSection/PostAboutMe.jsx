"use client";
import { postAboutMe } from "@/lib/actions/portfolioPost";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Modal,
  TextArea,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";
const PostAboutMe = () => {
  const router = useRouter();
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    const res = await postAboutMe(data);
    if (res.acknowledged) {
      toast.success("Data posted successfully");
      e.target.reset();
      router.refresh();
    } else {
      toast.error("Data not posted");
      return;
    }
  };
  return (
    <Modal>
      <Button variant="secondary">
        <FaPlus />
        Add Tech Stack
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
                <TextField isRequired name="name" type="text">
                  <Label>Name</Label>
                  <Input placeholder="John Doe" />
                </TextField>
                <TextField isRequired name="imageLink" type="text">
                  <Label>Image Link</Label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    variant="secondary"
                  />
                  <FieldError />
                </TextField>
                <TextField isRequired name="ResumeLink" type="text">
                  <Label>Resume Link</Label>
                  <Input
                    placeholder="https://example.com/image.jpg"
                    variant="secondary"
                  />
                  <FieldError />
                </TextField>
                <TextField isRequired name="bio" type="text">
                  <Label>Bio</Label>
                  <TextArea
                    placeholder="Tell us about yourself..."
                    variant="secondary"
                  />
                </TextField>
                <TextField name="x" type="text">
                  <Label>X</Label>
                  <Input placeholder="x.gen" />
                </TextField>
                <TextField isRequired name="gmail" type="email">
                  <Label>Gmail</Label>
                  <Input placeholder="john.doe@example.com" />
                </TextField>
                <TextField name="whatsapp" type="text">
                  <Label>Whatsapp</Label>
                  <Input placeholder="123-456-7890" />
                </TextField>
                <TextField isRequired name="linkedin" type="text">
                  <Label>LinkedIn</Label>
                  <Input placeholder="https://linkedin.com/in/johndoe" />
                </TextField>
                <TextField isRequired name="github" type="text">
                  <Label>GitHub</Label>
                  <Input placeholder="https://github.com/johndoe" />
                </TextField>
                <TextField name="facebook" type="text">
                  <Label>Facebook</Label>
                  <Input placeholder="https://facebook.com/johndoe" />
                </TextField>
                <TextField isRequired name="description" type="text">
                  <Label>Description</Label>
                  <TextArea
                    placeholder="Tell us about yourself..."
                    variant="secondary"
                  />
                </TextField>
                <TextField isRequired name="codeforces" type="text">
                  <Label>Codeforces Link</Label>
                  <TextArea
                    placeholder="codeforces Profile Link"
                    variant="secondary"
                  />
                </TextField>
                <TextField isRequired name="codechef" type="text">
                  <Label>Codechef Link</Label>
                  <TextArea
                    placeholder="codechef Profile Link"
                    variant="secondary"
                  />
                </TextField>
                <TextField isRequired name="codeforcesRating" type="number">
                  <Label>Codeforces Rating</Label>
                  <TextArea
                    placeholder="codeforces rating"
                    variant="secondary"
                  />
                </TextField>
                <TextField isRequired name="codechefRating" type="number">
                  <Label>Codechef Rating</Label>
                  <TextArea placeholder="codechef rating" variant="secondary" />
                </TextField>
                <div className="flex gap-2">
                  <Button type="submit">
                    <Check />
                    Submit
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

export default PostAboutMe;
