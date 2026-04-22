"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/lib/data";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-offwhite mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/40 via-cyan-400/20 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                i % 2 === 0
                  ? "md:pr-[55%] md:text-right"
                  : "md:pl-[55%] md:text-left"
              } pl-12 md:pl-0`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-2 w-4 h-4 rounded-full border-2 border-cyan-400 bg-navy-900 z-10 left-2.5 md:left-auto ${
                  i % 2 === 0
                    ? "md:right-[calc(50%-8px)]"
                    : "md:left-[calc(50%-8px)]"
                }`}
              >
                <div className="absolute inset-1 rounded-full bg-cyan-400 animate-glow-pulse" />
              </div>

              {/* Card */}
              <div className="card-glow rounded-2xl p-6 md:p-8">
                <div className={`flex flex-col gap-1 mb-4 ${i % 2 === 0 ? "md:items-end" : "md:items-start"}`}>
                  <span className="text-cyan-400 text-xs font-heading font-semibold tracking-wider uppercase">
                    {exp.duration} · {exp.location}
                  </span>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-offwhite">
                    {exp.role}
                  </h3>
                </div>
                <ul className={`space-y-2 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  {exp.details.map((detail, j) => (
                    <li
                      key={j}
                      className="text-offwhite/50 text-sm font-body leading-relaxed flex items-start gap-2"
                    >
                      <span className={`text-cyan-400 mt-1 shrink-0 ${i % 2 === 0 ? "md:order-2" : ""}`}>
                        ▹
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
