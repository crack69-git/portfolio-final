"use client";
import PostTechModal from "@/app/Components/AdminSection/PostTechModal";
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
  Table,
} from "@heroui/react";
import React from "react";

const PostAboutMe = () => {
  const onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Tech Stack</h1>
      <PostTechModal />
      <Table variant="secondary" className="my-10">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Email</Table.Column>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell>Kate Moore</Table.Cell>
                <Table.Cell>CEO</Table.Cell>
                <Table.Cell>Active</Table.Cell>
                <Table.Cell>kate@acme.com</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>John Smith</Table.Cell>
                <Table.Cell>CTO</Table.Cell>
                <Table.Cell>Active</Table.Cell>
                <Table.Cell>john@acme.com</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Sara Johnson</Table.Cell>
                <Table.Cell>CMO</Table.Cell>
                <Table.Cell>On Leave</Table.Cell>
                <Table.Cell>sara@acme.com</Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>Michael Brown</Table.Cell>
                <Table.Cell>CFO</Table.Cell>
                <Table.Cell>Active</Table.Cell>
                <Table.Cell>michael@acme.com</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default PostAboutMe;
