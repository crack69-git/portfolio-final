import { Button, Card, CloseButton, Tabs } from "@heroui/react";
import React from "react";

const ToogleCertificate = () => {
  return (
    <div className="my-5">
      <Tabs className="w-full max-w-4xl mx-auto">
        <Tabs.ListContainer>
          <Tabs.List aria-label="Options">
            <Tabs.Tab id="overview">
              Academic
              <Tabs.Indicator />
            </Tabs.Tab>
            <Tabs.Tab id="analytics">
              <Tabs.Separator />
              Competitive Programming
              <Tabs.Indicator />
            </Tabs.Tab>
            <Tabs.Tab id="reports">
              <Tabs.Separator />
              Others
              <Tabs.Indicator />
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.ListContainer>
        <Tabs.Panel className="pt-4" id="overview">
          <div className="">
            <Card className="w-full items-stretch md:flex-row">
              <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[120px] sm:w-[120px]">
                <img
                  alt="Cherries"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover select-none"
                  loading="lazy"
                  src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <Card.Header className="gap-1 text-left">
                  <Card.Title className="">Become an ACME Creator!</Card.Title>
                  <Card.Description>
                    Lorem ipsum dolor sit amet consectetur. Sed arcu donec id
                    aliquam dolor sed amet faucibus etiam.
                  </Card.Description>
                </Card.Header>
                <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">
                      Only 10 spots
                    </span>
                    <span className="text-xs text-muted">
                      Submission ends Oct 10.
                    </span>
                  </div>
                  <Button className="w-full sm:w-auto">Download Now</Button>
                </Card.Footer>
              </div>
            </Card>
          </div>
        </Tabs.Panel>
        <Tabs.Panel className="pt-4" id="analytics">
          <p>Track your metrics and analyze performance data.</p>
        </Tabs.Panel>
        <Tabs.Panel className="pt-4" id="reports">
          <p>Generate and download detailed reports.</p>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
};

export default ToogleCertificate;
