"use client";
import Lottie from "lottie-react";
import animationData from "@/assets/animation.json"; // direct import

export default function LottieAnimation() {
  return (
    <div className="w-64 h-64 md:w-100 md:h-100 lg:w-134 lg:h-134">
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
}
