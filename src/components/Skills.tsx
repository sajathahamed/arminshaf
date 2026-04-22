"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Languages: "from-blue-500/20 to-blue-600/5 border-blue-500/20",
  Frontend: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/20",
  Backend: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/20",
  Database: "from-amber-500/20 to-amber-600/5 border-amber-500/20",
  "Tools & Payments": "from-purple-500/20 to-purple-600/5 border-purple-500/20",
  "Currently Learning": "from-rose-500/20 to-rose-600/5 border-rose-500/20",
};

const pillColors: Record<string, string> = {
  Languages: "border-blue-500/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]",
  Frontend: "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-400/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]",
  Backend: "border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.2)]",
  Database: "border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:border-amber-400/50 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)]",
  "Tools & Payments": "border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]",
  "Currently Learning": "border-rose-500/30 text-rose-300 hover:bg-rose-500/10 hover:border-rose-400/50 hover:shadow-[0_0_15px_rgba(244,63,94,0.2)]",
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-offwhite mb-4">
            Tech <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + catIndex * 0.1 }}
              className={`card-glow rounded-2xl p-6 bg-gradient-to-br ${
                categoryColors[category.title] || "from-cyan-500/20 to-cyan-600/5 border-cyan-500/20"
              }`}
            >
              <h3 className="text-lg font-heading font-semibold text-offwhite mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: 0.3 + catIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-heading font-medium border backdrop-blur-sm transition-all duration-300 cursor-default ${
                      pillColors[category.title] || "border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10"
                    }`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
