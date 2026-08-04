import { Button, Drawer } from "@heroui/react";
import React from "react";
import { AiOutlineProject } from "react-icons/ai";
import { FaHome, FaUserCircle } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdWifiCalling3 } from "react-icons/md";

const DrawerSection = ({ links }) => {
  const placement = "left"; // corrected variable name
  return (
    <div className="flex flex-wrap gap-4">
      <Drawer key={placement}>
        <Button variant="secondary">
          <GiHamburgerMenu />
        </Button>
        <Drawer.Backdrop>
          <Drawer.Content placement={placement}>
            <Drawer.Dialog>
              <Drawer.CloseTrigger />
              {placement === "left" && <Drawer.Handle />}
              <Drawer.Header>
                <Drawer.Heading>Menubar</Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body className="flex flex-col gap-3 text-lg">
                {links}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </div>
  );
};

export default DrawerSection;
