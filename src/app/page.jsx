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
import FooterSection from "./Components/MainPage/footerSection";

export default function Home() {
  return (
    <div className="mt-5 ">
      <HeroSection />
      <AboutMeSection />
      <Separator className="my-10" />
      <TechStackSection />
      <ProjectSection />
      <Separator className="my-10" />
      <WorkingExp />
      <Separator className="my-10" />
      <EducationQualification />
      <Separator className="my-10" />
      <CertificationSection />
      <HireMeSection></HireMeSection>
      <FooterSection></FooterSection>
    </div>
  );
}
