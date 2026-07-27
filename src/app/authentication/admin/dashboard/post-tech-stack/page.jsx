"use client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Select,
  Form,
  Input,
  Label,
  ListBox,
  TextArea,
  TextField,
} from "@heroui/react";
import React from "react";

const PostAboutMe = () => {
  const onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  };
  const frontend = (
    <>
      <ListBox.Item id="html" textValue="HTML">
        HTML
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="css" textValue="CSS">
        CSS
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="javascript" textValue="JavaScript">
        JavaScript
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="typescript" textValue="TypeScript">
        TypeScript
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="react" textValue="React">
        React
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="nextjs" textValue="Next.js">
        Next.js
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="vuejs" textValue="Vue.js">
        Vue.js
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="angular" textValue="Angular">
        Angular
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="tailwindcss" textValue="Tailwind CSS">
        Tailwind CSS
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="bootstrap" textValue="Bootstrap">
        Bootstrap
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="sass" textValue="Sass">
        Sass
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="materialui" textValue="Material UI">
        Material UI
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="heroui" textValue="HeroUI">
        HeroUI
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="redux" textValue="Redux">
        Redux
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="zustand" textValue="Zustand">
        Zustand
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="framer-motion" textValue="Framer Motion">
        Framer Motion
        <ListBox.ItemIndicator />
      </ListBox.Item>

      <ListBox.Item id="threejs" textValue="Three.js">
        Three.js
        <ListBox.ItemIndicator />
      </ListBox.Item>
    </>
  );
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Post Tech Stack</h1>
      <Form className="grid grid-cols-2 gap-4" onSubmit={onSubmit}>
        <TextField name="name" type="text" className="col-span-2 ">
          <Label>Name</Label>
          <Input placeholder="John Doe" className="border border-gray-600" />
        </TextField>
        <Select
          name="frontend"
          id="frontend"
          className="w-full col-span-2"
          placeholder="Select frontend technologies"
          selectionMode="multiple"
        >
          <Label>Frontend</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox selectionMode="multiple">{frontend}</ListBox>
          </Select.Popover>
        </Select>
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
    </div>
  );
};

export default PostAboutMe;
