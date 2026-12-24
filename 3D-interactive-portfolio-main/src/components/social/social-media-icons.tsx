"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import {
  SiGithub,
  SiLeetcode,
  SiLinkedin,
  SiMedium,
  SiSubstack,
} from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={18} />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={18} />,
  },
  {
    name: "LeetCode",
    href: config.social.leetcode,
    icon: <SiLeetcode size={18} />,
  },
  {
    name: "Medium",
    href: config.social.medium,
    icon: <SiMedium size={18} />,
  },
  {
    name: "Substack",
    href: config.social.substack,
    icon: <SiSubstack size={18} />,
  },
].filter((button) => button.href);

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10 flex items-center gap-1">
      {show &&
        BUTTONS.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={button.name}
          >
            <Button
              variant="ghost"
              size="icon"
              className="text-neutral-600 dark:text-neutral-300 hover:text-red-500 dark:hover:text-red-400"
            >
              {button.icon}
            </Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
