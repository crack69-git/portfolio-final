"use client";

import React from "react";
import { Card, Avatar, Button, Chip, Link } from "@heroui/react";

export default function HireMeBanner() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center p-4">
      <Card className="relative w-full max-w-2xl overflow-hidden border-1 border-white/10 bg-background/60 p-6 backdrop-blur-xl shadow-2xl dark">
        {/* Subtle Background Glow Effect */}
        <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-6 z-10 relative">
          {/* Avatar Section */}
          <div className="relative flex-shrink-0">
            <Avatar
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
              className="h-28 w-28 text-large ring-2 ring-primary/50 ring-offset-2 ring-offset-background shadow-lg"
            />
            {/* Ping Indicator */}
            <span className="absolute bottom-1 right-1 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-background bg-success" />
            </span>
          </div>

          {/* Details & Tech Stack */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Alex Morgan
              </h2>
              <Chip
                size="sm"
                color="success"
                variant="dot"
                className="self-center md:self-auto border-none font-medium text-success"
              >
                Open for opportunities
              </Chip>
            </div>

            <p className="text-small font-semibold text-primary mb-2">
              Full-Stack Developer
            </p>

            <p className="text-small text-default-400 leading-relaxed mb-4">
              Specializing in high-performance web applications, modern UI
              design systems, and cloud architectures.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-1.5">
              <Chip size="sm" variant="flat" color="primary">
                Next.js
              </Chip>
              <Chip size="sm" variant="flat" color="primary">
                TypeScript
              </Chip>
              <Chip size="sm" variant="flat" color="primary">
                HeroUI
              </Chip>
              <Chip size="sm" variant="flat" color="primary">
                Tailwind
              </Chip>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto min-w-[140px]">
            <Button
              as={Link}
              href="mailto:toshashu00789@gmail.com"
              color="primary"
              variant="secondary"
              className="w-full font-semibold text-white"
              startContent={
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              }
            >
              Get in Touch
            </Button>

            <Button
              as={Link}
              href="#projects"
              variant="primary"
              color="default"
              className="w-full font-semibold"
            >
              View Work
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
