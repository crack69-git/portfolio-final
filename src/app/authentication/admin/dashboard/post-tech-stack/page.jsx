import PostTechModal from "@/app/Components/AdminSection/PostTechModal";
import PatchStack from "@/app/Components/EditSection/PatchStack";
import StackTable from "@/app/Components/EditSection/StackTable";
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
      <StackTable data={data} />
    </div>
  );
};

export default PostAboutMe;
