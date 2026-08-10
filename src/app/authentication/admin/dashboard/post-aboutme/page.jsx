import PostAboutMe from "@/app/Components/AdminSection/PostAboutMe";
import PatchAboutMeSection from "@/app/Components/EditSection/patchAboutMeSection";
// import PatchAboutMeSection from "@/app/Components/EditSection/patchAboutMeSection";
import { getAboutMe } from "@/lib/actions/PortfolioGet";

import { Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

import React from "react";
import { FaStar } from "react-icons/fa6";

const page = async () => {
  const data = await getAboutMe();
  console.log("data in post about me page", data[0].imageLink);
  return (
    <div className="min-h-calc(100vh-64px)">
      <h1 className="text-3xl font-bold mb-4">About Me</h1>
      <div>
        {data.length === 0 ? <PostAboutMe /> : <div></div>}
        <Card className="w-full items-stretch md:flex-row">
          <div className="bg-amber-50 relative h-[340px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[340px] sm:w-fit mx-auto">
            <Image
              src={data[0]?.imageLink}
              loading="lazy"
              alt="Image"
              width={220}
              height={220}
              className="object-cover mx-auto"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <Card.Header className="gap-1">
              <Card.Title className="pr-8 text-2xl font-bold">
                {data[0]?.name}
              </Card.Title>
              <Card.Description>{data[0]?.description}</Card.Description>
            </Card.Header>
            <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground flex flex-wrap mb-5">
                  {data[0]?.bio}
                </span>
                <span className="text-xs text-muted">
                  Github:{" "}
                  <Link
                    href={data[0]?.github}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    {data[0]?.github}
                  </Link>
                </span>
                <span className="text-xs text-muted flex flex-wrap">
                  LinkedIn:{" "}
                  <Link
                    href={data[0]?.linkedin}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    {data[0]?.linkedin}
                  </Link>
                </span>
                <span className="text-xs text-muted">X: {data[0]?.x}</span>
                <span className="text-xs text-muted">
                  Gmail:{" "}
                  <Link
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${data[0]?.gmail}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline text-xs "
                  >
                    {data[0]?.gmail}
                  </Link>
                </span>
                <span className="text-xs text-muted">
                  WhatsApp: {data[0]?.whatsapp}
                </span>
                <span className="text-xs text-muted">
                  Facebook:{" "}
                  <Link
                    href={data[0]?.facebook}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    {data[0]?.facebook}
                  </Link>
                </span>
                <span className="flex-wrap text-xs text-muted flex items-center">
                  Codeforces:{" "}
                  <Link
                    href={data[0]?.codeforces}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    {data[0]?.codeforces}
                  </Link>
                </span>
                <span className="flex-wrap text-xs text-muted flex items-center gap-1">
                  Codechef:{" "}
                  <Link
                    href={data[0]?.codechef}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    {data[0]?.codechef}
                  </Link>
                </span>
                <span className="text-xs text-muted flex items-center gap-1">
                  Codeforces Rating: {data[0]?.codeforcesRating}
                  <FaStar className="text-yellow-400" />
                </span>
                <span className="text-xs text-muted flex items-center gap-1">
                  Codechef Rating: {data[0]?.codechefRating}
                  <FaStar className="text-yellow-400" />
                </span>
              </div>
            </Card.Footer>
            <div>
              <PatchAboutMeSection data={data} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default page;
