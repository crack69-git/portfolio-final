"use client";
import Link from "next/link";
import React from "react";

const NavLink = ({ href, children }) => {
  const handleClick = (e) => {
    if (href.includes("#")) {
      const targetId = href.split("#")[1];
      const element = document.getElementById(targetId);

      if (element) {
        e.preventDefault();
        // Update URL cleanly without stacking
        window.history.pushState(null, "", `/#${targetId}`);
        // Smooth scroll to target
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div>
      <Link href={href} onClick={handleClick}>
        <span className="flex items-center gap-1 px-3 py-2 rounded hover:bg-gray-800 transition">
          {children}
        </span>
      </Link>
    </div>
  );
};

export default NavLink;
