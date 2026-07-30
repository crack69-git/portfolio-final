import CertificationSection from "@/app/Components/AdminSection/CertificationSection";
import { getCertificates } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";
const page = async () => {
  const data = await getCertificates();
  console.log(data);
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Certification</h1>
      <CertificationSection />
      <Table variant="secondary" className="my-10">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Ceertificate Name</Table.Column>
              <Table.Column>Institute</Table.Column>
              <Table.Column>Score</Table.Column>
              <Table.Column>Date</Table.Column>
              <Table.Column>Section</Table.Column>
              <Table.Column>Actions</Table.Column>
            </Table.Header>
            <Table.Body>
              {data?.map((item) => (
                <Table.Row key={item._id}>
                  <Table.Cell isRowHeader>{item.certificationName}</Table.Cell>
                  <Table.Cell>{item.institute}</Table.Cell>
                  <Table.Cell>{item.score}</Table.Cell>
                  <Table.Cell>{item.date}</Table.Cell>
                  <Table.Cell>{item.secion}</Table.Cell>
                  <Table.Cell>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                    <Button variant="secondary" size="sm" className="ml-2">
                      Delete
                    </Button>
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
