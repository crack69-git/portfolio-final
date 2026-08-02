import EducationPost from "@/app/Components/AdminSection/EducationQualificaitonPostSection";
import EducationTable from "@/app/Components/EditSection/EducationTable";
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
      <EducationTable data={data} />
    </div>
  );
};

export default page;
