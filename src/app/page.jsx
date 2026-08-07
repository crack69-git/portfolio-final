import Image from "next/image";
import HeroSection from "./Components/MainPage/HeroSection";
import AboutMeSection from "./Components/MainPage/AboutMeSection";
import TechStackSection from "./Components/MainPage/TechStackSection";
import { Separator } from "@heroui/react";
import ProjectSection from "./Components/MainPage/ProjectSection";
import WorkingExp from "./Components/MainPage/WorkingExp";
import CertificationSection from "./Components/MainPage/CertificationSection";
import EducationQualification from "./Components/MainPage/EducationQualification";
import HireMeSection from "./Components/MainPage/HireMeSection";

export const metadata = {
  title: "Ashu-Portfolio",
  description: "Ashutosh Portfolio",
};

export default function Home() {
  return (
    <div className="mt-5 overflow-x-hidden">
      <HeroSection />
      <AboutMeSection id="about-me" />
      <Separator className="my-10" />
      <TechStackSection id="tech-stack" />
      <ProjectSection id="projects" />
      <Separator className="my-10" />
      <WorkingExp id="working-exp" />
      <Separator className="my-10" />
      <EducationQualification id="education" />
      <Separator className="my-10" />
      <CertificationSection id="certifications" />
      <HireMeSection id="contact" />
    </div>
  );
}
