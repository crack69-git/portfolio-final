"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { RiErrorWarningLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-3xl text-center">
        {/* Error Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150" />

            {/* Icon Container */}
            <div className="relative flex items-center justify-center w-24 h-24 rounded-3xl border border-default-200 bg-default-100/60 backdrop-blur-xl shadow-xl">
              <RiErrorWarningLine className="text-primary" size={48} />
            </div>
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-[clamp(7rem,20vw,13rem)] font-black leading-none tracking-tighter bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-transparent">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
          Page not found
        </h2>

        {/* Description */}
        <p className="mt-4 max-w-xl mx-auto text-default-500 text-base md:text-lg leading-relaxed">
          Sorry, we couldn't find the page you're looking for. It may have been
          moved, deleted, or the URL might be incorrect.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-8">
          <Link href="/">
            <Button
              color="primary"
              size="lg"
              radius="lg"
              startContent={<FiHome size={18} />}
              className="font-semibold px-7"
            >
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Bottom text */}
        <div className="mt-12 text-sm text-default-400">
          <span>Error code: </span>
          <span className="font-mono">404</span>
        </div>
      </div>
    </main>
  );
}
