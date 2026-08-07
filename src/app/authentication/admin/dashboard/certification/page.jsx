import CertificationSection from "@/app/Components/AdminSection/CertificationSection";
import CertificationTable from "@/app/Components/AdminSection/CertificationTable";
import { getCertificates } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";
const page = async () => {
  const data = await getCertificates();
  console.log("certificates", data);
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">Certification</h1>
      <CertificationSection />
      <CertificationTable data={data} />
    </div>
  );
};

export default page;
