import Link from "next/link";
import React from "react";
import { BoxReveal } from "../reveal-animations";
import { cn } from "@/lib/utils";

const SkillsSection = () => {
  return (
    <section id="skills" className="w-full h-screen md:h-[140dvh]">
      <div className="top-[76px] sticky mb-96">
        <Link href={"#skills"}>
          <BoxReveal width="100%">
            <h2
              className={cn(
                "bg-clip-text text-4xl text-center text-transparent md:text-7xl font-display",
                "bg-gradient-to-b from-black/90 to-black/50",
                "dark:bg-gradient-to-b dark:from-white/90 dark:to-white/30"
              )}
            >
              SKILLS
            </h2>
          </BoxReveal>
        </Link>
        <p className="mx-auto mt-3 max-w-3xl font-mono text-xs md:text-sm text-center text-neutral-500 dark:text-neutral-400">
          (hint: hover or press any key on the 3D keyboard)
        </p>
      </div>
    </section>
  );
};

export default SkillsSection;
