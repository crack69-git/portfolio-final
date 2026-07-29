import EducationPost from "@/app/Components/AdminSection/EducationQualificaitonPostSection";
import { getEducation } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";
const page = async () => {
  const data = await getEducation();
  console.log(data, "data");
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Education Qualification</h1>
      <EducationPost />
      <Table variant="secondary" className="my-10">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Education Name</Table.Column>
              <Table.Column>Institution</Table.Column>
              <Table.Column>Grade</Table.Column>
              <Table.Column>Session From</Table.Column>
              <Table.Column>Session To</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {data?.map((education) => (
                <Table.Row key={education._id}>
                  <Table.Cell isRowHeader>{education.education}</Table.Cell>
                  <Table.Cell>{education.institute}</Table.Cell>
                  <Table.Cell>{education.score}</Table.Cell>
                  <Table.Cell>{education.dateFrom}</Table.Cell>
                  <Table.Cell>{education.dateTo}</Table.Cell>
                  <Table.Cell>
                    <div className="flex flex-col gap-2">
                      <Button variant="secondary">Edit</Button>
                      <Button variant="danger">Delete</Button>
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

export default page;
