"use client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
const PostAboutMe = () => {
  const onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  };
  return (
    <Form className="grid grid-cols-6  w-full  gap-4" onSubmit={onSubmit}>
      <TextField name="name" type="text" className="col-span-3">
        <Label>Name</Label>
        <Input placeholder="John Doe" />
      </TextField>
      <TextField name="imageLink" type="text" className="col-span-3">
        <Label>Image Link</Label>
        <Input
          placeholder="https://example.com/image.jpg"
          variant="secondary"
        />
        <FieldError />
      </TextField>
      <TextField isRequired name="bio" type="text" className="col-span-6">
        <Label>Bio</Label>
        <TextArea placeholder="Tell us about yourself..." variant="secondary" />
      </TextField>
      <TextField name="gmail" type="email" className="col-span-2">
        <Label>Gmail</Label>
        <Input placeholder="john.doe@example.com" />
      </TextField>
      <TextField name="whatsapp" type="text" className="col-span-2">
        <Label>Whatsapp</Label>
        <Input placeholder="123-456-7890" />
      </TextField>
      <TextField name="linkedin" type="text" className="col-span-2">
        <Label>LinkedIn</Label>
        <Input placeholder="https://linkedin.com/in/johndoe" />
      </TextField>
      <TextField
        isRequired
        name="description"
        type="text"
        className="col-span-6"
      >
        <Label>Description</Label>
        <TextArea placeholder="Tell us about yourself..." variant="secondary" />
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
  );
};

export default PostAboutMe;
