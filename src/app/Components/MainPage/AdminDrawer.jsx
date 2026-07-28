"use client";
import { Button, Dropdown, Label } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { CgMenuLeftAlt } from "react-icons/cg";

const AdminDrawer = () => {
  const items = (
    <>
      <Dropdown.Item id="home" textValue="Home">
        <Link href="/authentication/admin/dashboard">
          <Label>Home</Label>
        </Link>
      </Dropdown.Item>
      <Dropdown.Item id="post-about-me" textValue="Post About Me">
        <Link href="/authentication/admin/dashboard/post-aboutme">
          <Label>Post About Me</Label>
        </Link>
      </Dropdown.Item>
      <Dropdown.Item id="post-tech-stack" textValue="Post Tech Stack">
        <Link href="/authentication/admin/dashboard/post-tech-stack">
          <Label>Post Tech Stack</Label>
        </Link>
      </Dropdown.Item>
      <Dropdown.Item id="post-project" textValue="Post Project">
        <Link href="/authentication/admin/dashboard/post-project">
          <Label>Post Project</Label>
        </Link>
      </Dropdown.Item>
      <Dropdown.Item
        id="education-qualification"
        textValue="Education Qualification"
      >
        <Link href="/authentication/admin/dashboard/education-qualification">
          <Label>Education Qualification</Label>
        </Link>
      </Dropdown.Item>
      <Dropdown.Item id="certification" textValue="Certification">
        <Link href="/authentication/admin/dashboard/certification">
          <Label>Certification</Label>
        </Link>
      </Dropdown.Item>
    </>
  );
  return (
    <Dropdown>
      <Button aria-label="Menu" variant="secondary">
        <CgMenuLeftAlt />
        Menu
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
          {items}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
};

export default AdminDrawer;
