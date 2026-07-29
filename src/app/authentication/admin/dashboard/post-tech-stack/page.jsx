import PostTechModal from "@/app/Components/AdminSection/PostTechModal";
import { getStack } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";
import { FaStar } from "react-icons/fa";

const PostAboutMe = async () => {
  const data = await getStack();
  console.log(data);
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Tech Stack</h1>
      <PostTechModal />
      <Table variant="secondary" className="my-10">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-full">
            <Table.Header>
              <Table.Column isRowHeader>Language</Table.Column>
              <Table.Column>Experience</Table.Column>
              <Table.Column>Field</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {data.map((item) => (
                <Table.Row key={item._id}>
                  <Table.Cell>{item.stackName}</Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-1 h-full w-full">
                      {item.experience}
                      <FaStar className="text-yellow-400"></FaStar>
                    </div>
                  </Table.Cell>
                  <Table.Cell>{item.properties}</Table.Cell>
                  <Table.Cell>
                    <div className="flex  items-center gap-2">
                      <Button variant="secondary">Edit</Button>
                      <Button variant="Danger" className="bg-red-500">
                        Delete
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default PostAboutMe;
