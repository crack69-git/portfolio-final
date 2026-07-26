import { Button, Chip, Popover } from "@heroui/react";
import { BiLogoGmail } from "react-icons/bi";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdConnectWithoutContact } from "react-icons/md";

export function PopoverBasic() {
  return (
    <div className="flex items-center gap-4">
      <Popover>
        <Button variant="secondary" className="text-white min-w-fit w-72">
          <MdConnectWithoutContact />
          Get in touch
        </Button>
        <Popover.Content className="max-w-64">
          <Popover.Dialog className="flex flex-wrap gap-1">
            <Chip className="text-2xl p-3">
              <FaXTwitter />
            </Chip>
            <Chip className="text-2xl p-3">
              <FaLinkedinIn />
            </Chip>
            <Chip className="text-2xl p-3">
              <BiLogoGmail />
            </Chip>
            <Chip className="text-2xl p-3">
              <FaFacebookF />
            </Chip>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </div>
  );
}
