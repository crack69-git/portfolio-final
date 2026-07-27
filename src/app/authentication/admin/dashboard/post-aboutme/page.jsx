import PostAboutMe from "@/app/Components/AdminSection/PostAboutMe";
import React from "react";

const page = () => {
  return (
    <div className="min-h-calc(100vh-64px)">
      <h1 className="text-3xl font-bold mb-4">Post About Me</h1>
      <div>
        <PostAboutMe />
      </div>
    </div>
  );
};

export default page;
