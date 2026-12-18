
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Layers3,
  Database,
  Lightbulb,
  Rocket,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "I build complete web applications, from responsive frontend interfaces to robust backend APIs and database integration.",
    icon: Layers3,
    tags: ["React", "Next.js", "NestJS"],
  },
  {
    number: "02",
    title: "Clean & Scalable Code",
    description:
      "I focus on maintainable architecture, reusable components, clean code principles, and efficient database design.",
    icon: Database,
    tags: ["TypeScript", "PostgreSQL", "Prisma"],
  },
  {
    number: "03",
    title: "Problem-Solving Mindset",
    description:
      "I enjoy tackling technical challenges, debugging complex issues, and turning real-world requirements into practical solutions.",
    icon: Lightbulb,
    tags: ["Debugging", "Logic", "Optimization"],
  },
  {
    number: "04",
    title: "Continuous Improvement",
    description:
      "I continuously explore new technologies, improve my engineering skills, and adapt to modern development practices.",
    icon: Rocket,
    tags: ["Docker", "Linux", "Learning"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function WhyHireMe() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-hire-me"
      className="relative isolate overflow-hidden bg-transparent py-24 sm:py-28 lg:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          {/* Label */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2">
            <Code2 size={14} className="text-purple-400" />

            <span className="text-xs font-semibold tracking-[0.2em] text-purple-300">
              WHY WORK WITH ME
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Why{" "}
            <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              Hire Me?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            I combine full-stack development skills, problem-solving
            abilities, and a passion for technology to build meaningful
            digital experiences.
          </p>

          {/* Decorative Line */}
          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-indigo-500" />
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                variants={shouldReduceMotion ? {} : cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -8, transition: { duration: 0.25 } }
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#100B1C]/80 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-purple-500/40 hover:bg-[#171027]/95 sm:p-7"
              >
                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-600/0 blur-[70px] transition-all duration-500 group-hover:bg-purple-600/20" />

                {/* Card Top */}
                <div className="relative mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-linear-to-br from-purple-500/15 to-indigo-500/10 text-purple-300 transition-all duration-300 group-hover:scale-110 group-hover:border-purple-400/40 group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="font-mono text-sm text-gray-600 transition-colors group-hover:text-purple-400">
                    /{item.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative flex flex-1 flex-col">
                  <h3 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-purple-300">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/0.3 px-2.5 py-1 font-mono text-[10px] text-gray-400 transition-colors group-hover:border-purple-500/20 group-hover:text-purple-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-purple-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 flex flex-col items-center justify-center gap-5 text-center sm:flex-row"
        >
          <p className="text-sm text-gray-400">
            Have a project in mind? Let&apos;s build something great together.
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-purple-300 transition-all duration-300 hover:border-purple-400/60 hover:bg-purple-500/20 hover:text-white"
          >
            Let&apos;s Talk

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
