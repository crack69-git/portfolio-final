"use client";
import Lottie from "lottie-react";
import animationData from "@/assets/animation.json"; // direct import

export default function LottieAnimation() {
  return (
    <div className="w-164 h-164 ">
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
}
