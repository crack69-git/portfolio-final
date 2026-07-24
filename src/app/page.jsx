import Image from "next/image";
import HeroSection from "./Components/MainPage/HeroSection";
import AboutMeSection from "./Components/MainPage/AboutMeSection";
import TechStackSection from "./Components/MainPage/TechStackSection";
import { Separator } from "@heroui/react";

export default function Home() {
  return (
    <div className="mt-5 ">
      <HeroSection />
      <AboutMeSection />
      <Separator className="my-10" />
      <TechStackSection />
    </div>
  );
}
