"use client";
import React from "react";
import ProfileCard from "../ReactBits/ProfileCard";
const HeroImage = () => {
  return (
    <div>
      <ProfileCard
        name="Ashutosh Tanchangya"
        title="Mern Stack Developer"
        handle="javicodes"
        status="Online"
        contactText="Contact Me"
        avatarUrl="/profile.png"
        showUserInfo={false}
        enableTilt={true}
        enableMobileTilt={false}
        onContactClick={() => console.log("Contact clicked")}
        behindGlowColor="rgba(125, 190, 255, 0.67)"
        behindGlowEnabled={false}
        innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
      />
    </div>
  );
};

export default HeroImage;
