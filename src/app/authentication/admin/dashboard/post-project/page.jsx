import PostProject from "@/app/Components/AdminSection/PostProject";
import PatchProject from "@/app/Components/EditSection/PatchProject";
import { getProjects, getStack } from "@/lib/actions/PortfolioGet";
import { Button, Table } from "@heroui/react";
import React from "react";

const page = async () => {
  const stack = await getStack();
  const data = await getProjects();

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-5">My Projects</h1>
      <PostProject stack={stack} />
      <PatchProject data={data} />
    </div>
  );
};

export default page;
