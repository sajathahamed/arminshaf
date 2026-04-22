"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { personalInfo, typingRoles } from "@/lib/data";
import CVDownloadButton from "./CVDownloadButton";

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const typeEffect = useCallback(() => {
    const role = typingRoles[currentRole];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === role) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % typingRoles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? role.substring(0, displayText.length - 1)
          : role.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [currentRole, displayText, isDeleting]);

  useEffect(() => {
    const cleanup = typeEffect();
    return cleanup;
  }, [typeEffect]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Floating code decoration */}
      <div className="absolute top-20 right-10 opacity-[0.04] text-cyan-400 font-mono text-xs leading-relaxed hidden lg:block select-none pointer-events-none">
        <pre>{`const developer = {
  name: "Mohamed Inshaf",
  stack: ["React", "Node", "Spring"],
  passion: "Building great software",
  location: "Colombo, LK"
};

async function buildAmazingThings() {
  while (developer.passion) {
    await learn();
    await code();
    await deploy();
  }
}`}</pre>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-cyan-400 font-heading font-medium text-sm tracking-[0.2em] uppercase mb-4"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-offwhite leading-[1.1] mb-4"
            >
              {personalInfo.name.split(" ")[0]}
              <br />
              <span className="text-gradient">{personalInfo.name.split(" ").slice(1).join(" ")}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-offwhite/60 font-heading mb-6 h-8"
            >
              <span>{displayText}</span>
              <span className="typewriter-cursor" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-offwhite/50 text-base md:text-lg max-w-lg leading-relaxed mb-8"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-heading font-semibold text-sm tracking-wide bg-cyan-400 text-navy-900 hover:bg-cyan-500 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all duration-300"
              >
                View My Work
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12,5 19,12 12,19" />
                </svg>
              </a>
              <CVDownloadButton variant="outlined" />
            </motion.div>
          </motion.div>

          {/* Right - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Rotating dashed border */}
              <div className="absolute inset-0 w-64 h-64 sm:w-80 sm:h-80 mx-auto">
                <svg
                  className="w-full h-full rotating-border"
                  viewBox="0 0 320 320"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="155"
                    fill="none"
                    stroke="rgba(0, 212, 255, 0.3)"
                    strokeWidth="2"
                    strokeDasharray="12 8"
                  />
                </svg>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-full bg-cyan-400/5 blur-2xl" />

              {/* Profile image placeholder */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-full overflow-hidden border-2 border-cyan-400/20">
                <div className="w-full h-full bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center">
                  <span className="text-6xl sm:text-7xl font-heading font-bold text-gradient">
                    MI
                  </span>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-2 top-10 sm:-right-4 sm:top-12 glass rounded-lg px-3 py-2 text-xs font-heading text-cyan-400"
              >
                Spring Boot
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 bottom-16 sm:-left-4 sm:bottom-20 glass rounded-lg px-3 py-2 text-xs font-heading text-cyan-400"
              >
                MERN Stack
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute right-2 bottom-4 sm:right-0 sm:bottom-6 glass rounded-lg px-3 py-2 text-xs font-heading text-cyan-400"
              >
                Full Stack
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-offwhite/30 text-xs font-body tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-offwhite/20 flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
