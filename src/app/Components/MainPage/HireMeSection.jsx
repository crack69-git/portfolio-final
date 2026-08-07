import React from "react";
import { Card } from "@heroui/react";
import { getAboutMe } from "@/lib/actions/PortfolioGet";
import Link from "next/link";
import { SiGmail } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import { ImLinkedin2, ImWhatsapp } from "react-icons/im";
import { FaFacebookF } from "react-icons/fa";
import { FcContacts } from "react-icons/fc";
import { IoMdShareAlt } from "react-icons/io";

export default async function HireMeBanner() {
  const data = await getAboutMe();
  console.log(data);
  return (
    <div
      id="contact"
      className="flex min-h-[300px] w-fit mx-auto items-center justify-center p-4"
    >
      <Card className="relative w-full  overflow-hidden border-1 border-white/10 bg-background/60 p-6 backdrop-blur-xl shadow-2xl dark">
        {/* Subtle Background Glow Effect */}
        <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-6 z-10 relative">
          <div className="flex-1 text-center md:text-left border p-4 rounded-lg shadow-md bg-gray-900">
            <h4 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <FcContacts />
              Contact Me
            </h4>
            <Link
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${data[0]?.gmail}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="flex items-center gap-2 max-sm:text-sm text-lg">
                <SiGmail />
                Gmail:{" "}
                <span className="text-blue-300 hover:underline flex items-center">
                  tanchangyaashutosh0356
                  <IoMdShareAlt />
                </span>
              </p>
            </Link>
            <Link
              href={data[0]?.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="flex items-center gap-2 max-sm:text-sm text-lg">
                <ImLinkedin2 />
                Linkedin:{" "}
                <span className="text-blue-300 hover:underline flex items-center">
                  ashutoshtanchangya
                  <IoMdShareAlt />
                </span>
              </p>
            </Link>
            <Link
              href={data[0]?.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="flex items-center gap-2 max-sm:text-sm text-lg">
                <FaFacebookF />
                Facebook:{" "}
                <span className="text-blue-300 hover:underline flex items-center">
                  Ashutosh Tanchangya
                  <IoMdShareAlt />
                </span>
              </p>
            </Link>
            <p className="flex items-center gap-2 max-sm:text-sm text-lg">
              <ImWhatsapp />
              Whatsapp: {data[0].whatsapp}
            </p>
          </div>

          {/* Action CTAs */}
        </div>
      </Card>
    </div>
  );
}
