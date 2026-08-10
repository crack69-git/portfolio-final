import { getSingleProject } from "@/lib/actions/PortfolioGet";
import { Card, Chip, Separator } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { RiShareForwardLine } from "react-icons/ri";
import { VscLiveShare } from "react-icons/vsc";

const page = async ({ params }) => {
  const { id } = await params;
  const data = await getSingleProject(id);

  const liveLink = data.additionalInfo[1];
  console.log("Live Link:", liveLink?.link);
  const isValidLink = (link) => {
    if (!link || typeof link !== "string") return false;
    try {
      new URL(link);
      return true;
    } catch {
      return false;
    }
  };
  const checkLink = isValidLink(liveLink?.link) ? true : false;
  console.log("Check Link:", checkLink);

  return (
    <div className="w-4/5 mx-auto my-5 min-h-screen">
      <Card className="w-full grid grid-cols-1 gap-5" variant="secondary">
        <div className="relative h-full w-full shrink-0 overflow-hidden rounded-2xl sm:h-80 sm:w-full ">
          {checkLink ? (
            <iframe
              src={liveLink?.link}
              title="Live Project"
              allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          ) : (
            <span className="text-gray-400">
              No live project link available
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <Card.Header>
            <Card.Title>
              <span className="text-4xl font-bold">{data.projectName}</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.stacks.map((stack, index) => (
                  <Chip
                    key={index}
                    color="success"
                    className="mb-2 text-sm border border-green-600"
                  >
                    {stack}
                  </Chip>
                ))}
              </div>
            </Card.Title>
            <Separator className="my-6 bg-gray-600" />
            <div className="max-sm:text-sm text-lg mb-6 ">
              <div className="mb-3 flex flex-col">
                <span className="font-semibold text-gray-300 ">
                  Description:{" "}
                </span>
                <span className="max-sm:text-sm text-gray-400 whitespace-pre-wrap [tab-size:4]">
                  {data?.description}
                </span>
              </div>
              <Separator className="my-6 bg-gray-600" />
              <div className="mb-3 flex flex-col">
                <span className="font-semibold text-gray-300">
                  Challenges:{" "}
                </span>
                <span className="max-sm:text-sm text-gray-400 whitespace-pre-wrap [tab-size:4]">
                  {data?.challenges}
                </span>
              </div>
              <Separator className="my-6 bg-gray-600" />
              <div className="mb-3 flex flex-col">
                <span className="font-semibold text-gray-300">
                  Potential Improvements:{" "}
                </span>
                <span className="max-sm:text-sm text-gray-400 whitespace-pre-wrap [tab-size:4]">
                  {data?.improvements}
                </span>
              </div>
            </div>
          </Card.Header>
          <Card.Content>
            {data.additionalInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-center gap-1 max-sm:text-sm text-lg font-semibold"
              >
                {info.name} :{" "}
                {info?.link ? (
                  <Link
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-300 hover:underline flex items-center gap-1"
                  >
                    {info.link}
                    <RiShareForwardLine />
                  </Link>
                ) : (
                  <span>N/A</span>
                )}
              </div>
            ))}
          </Card.Content>
          <Separator className="my-6 bg-gray-600" />
          <Card.Footer className="mt-6 flex flex-col gap-3">
            {checkLink && liveLink?.link ? (
              <Link
                href={liveLink.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="flex items-center gap-2 font-bold mb-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer">
                  <VscLiveShare />
                  View Live Project
                </button>
              </Link>
            ) : (
              <span className="text-gray-400">
                No live project link available
              </span>
            )}
            <span>
              <span className="font-semibold">Deployed On:</span>{" "}
              {data.submissionDate}
            </span>
          </Card.Footer>
        </div>
      </Card>
    </div>
  );
};

export default page;
