"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-offwhite mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="card-glow rounded-2xl p-6 md:p-8 relative overflow-hidden group"
            >
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

              {/* Icon placeholder */}
              <div className="w-14 h-14 rounded-xl bg-cyan-400/5 border border-cyan-400/10 flex items-center justify-center mb-5 group-hover:border-cyan-400/30 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-cyan-400"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>

              <h3 className="text-lg font-heading font-bold text-offwhite mb-2">
                {edu.degree}
              </h3>

              {edu.institution && (
                <p className="text-cyan-400/80 text-sm font-heading font-medium mb-1">
                  {edu.institution}
                </p>
              )}

              {edu.via && (
                <p className="text-offwhite/40 text-xs font-body mb-2">{edu.via}</p>
              )}

              <p className="text-offwhite/50 text-sm font-body mb-2">
                {edu.duration}
              </p>

              {edu.results && (
                <div className="mt-3 inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-heading font-semibold">
                  Results: {edu.results}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
