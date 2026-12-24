"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";

interface HeaderProps {
  loader?: boolean;
}

const QUICK_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "3D Sandbox", href: "/sandbox" },
  { label: "Certs", href: "/#certifications" },
  { label: "CV", href: "/resume" },
  { label: "About", href: "/about" },
];

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const pathname = usePathname();

  return (
    <motion.header
      className={cn(styles.header, "fixed inset-x-0 top-0 z-[40] px-3 sm:px-5 pt-3")}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: loader ? 3.5 : 0, duration: 0.6 }}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl h-14 px-3 sm:px-5 rounded-2xl flex items-center justify-between gap-4",
          "border border-border/70 bg-white/75 dark:bg-neutral-950/75 backdrop-blur-xl",
          "shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]",
          "transition-colors duration-300"
        )}
      >
        {/* Brand Monogram + Crisp Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 shrink-0 focus:outline-none"
          onClick={() => setIsActive(false)}
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-red-700 text-white font-display text-xs tracking-wider shadow-sm shadow-red-600/30 group-hover:scale-105 transition-transform">
            SS
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-sans font-semibold text-sm tracking-tight text-neutral-900 dark:text-white group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
              {config.author}
            </span>
            <span className="hidden sm:block font-mono text-[10px] tracking-wide text-neutral-500 dark:text-neutral-400 mt-0.5">
              AI / ML · Full-Stack
            </span>
          </span>
        </Link>

        {/* Center Quick Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {QUICK_LINKS.map((item) => {
            const active =
              !item.href.startsWith("/#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsActive(false)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-colors",
                  active
                    ? "bg-red-500/15 text-red-600 dark:text-red-400"
                    : "text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800/70"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center">
            <OnlineUsers />
          </div>
          <FunnyThemeToggle className="w-6 h-6" />
          <button
            type="button"
            onClick={() => setIsActive((v) => !v)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "h-9 px-3 rounded-xl border border-border/80 bg-neutral-100/70 dark:bg-neutral-900/80 hover:border-red-500/50 transition-colors"
            )}
          >
            <div className="relative flex items-center text-xs font-mono font-medium text-neutral-800 dark:text-neutral-100 w-10 justify-center">
              <motion.span
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.span>
              <motion.span
                variants={opacity}
                animate={isActive ? "open" : "closed"}
                className="absolute"
              >
                Close
              </motion.span>
            </div>
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            />
          </button>
        </div>
      </div>

      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
        onClick={() => setIsActive(false)}
      />
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
