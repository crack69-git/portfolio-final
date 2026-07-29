import AdminDrawer from "@/app/Components/MainPage/AdminDrawer";
import React from "react";

const layout = ({ children }) => {
  return (
    <div className="min-h-calc(100vh-64px) w-11/12 mx-auto flex max-sm:flex-col gap-2 mt-5 ">
      <AdminDrawer />
      <main>{children}</main>
    </div>
  );
};

export default layout;
