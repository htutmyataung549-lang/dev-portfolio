"use client";

import { skills } from "@/data/portfolioData";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

function BrandIcon({ icon }: { icon: (typeof skills)[number]["icon"] }) {
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-12">
      {/* Title */}
      <div className="mb-8 text-center">
        <h3 className="text-xl font-bold text-white">My Skills</h3>
        <p className="mt-1 text-xs text-zinc-400">Technologies I work with</p>
      </div>
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-purple-500/20 bg-[#120e24]/90 px-6 py-7 shadow-[0_0_30px_rgba(139,92,246,0.08)] backdrop-blur-md">
        {/* Infinite Logo Slider */}
        <div className="relative w-full overflow-hidden">
          {/* Left / Right Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-[#120e24] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-[#120e24] to-transparent" />

          <motion.div
            className="flex w-max items-center gap-10"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 35,
                ease: "linear",
              },
            }}
          >
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="group flex w-24 shrink-0 flex-col items-center justify-center gap-3 rounded-xl px-2 py-4 transition-all duration-300 hover:bg-purple-500/[0.07]"
              >
                {/* Brand Logo */}
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-white/4 transition-all duration-300 group-hover:scale-110 group-hover:border-purple-500/40 group-hover:bg-purple-500/10 group-hover:shadow-[0_0_18px_rgba(139,92,246,0.2)]"
                  style={{
                    color: `#${skill.icon.hex}`,
                  }}
                >
                  <BrandIcon icon={skill.icon} />
                </div>

                {/* Skill Name */}
                <span className="text-center text-xs font-medium text-zinc-400 transition-colors group-hover:text-white">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
