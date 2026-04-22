"use client";

import { personalInfo } from "@/lib/data";
import toast, { Toaster } from "react-hot-toast";

export default function CVDownloadButton({
  variant = "outlined",
  className = "",
}: {
  variant?: "filled" | "outlined";
  className?: string;
}) {
  const handleDownload = () => {
    toast.success("CV Downloaded! ✅", {
      style: {
        background: "#0D1326",
        color: "#F0F4FF",
        border: "1px solid rgba(0, 212, 255, 0.3)",
      },
      iconTheme: {
        primary: "#00D4FF",
        secondary: "#0D1326",
      },
    });
  };

  const baseClasses =
    "inline-flex items-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold text-sm tracking-wide transition-all duration-300";

  const variants = {
    filled:
      "bg-cyan-400 text-navy-900 hover:bg-cyan-500 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]",
    outlined:
      "border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]",
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <a
        href={personalInfo.cvPath}
        download
        onClick={handleDownload}
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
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
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7,10 12,15 17,10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download CV
      </a>
    </>
  );
}
