"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  Send,
  Code2,
  Files,
  Search,
  GitBranch,
  Blocks,
  Folder,
  FolderOpen,
  FileCode2,
  FileJson,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Plus,
  Trash2,
  Check,
  Box,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const CODE_TABS = {
  "about.tsx": `export default function Hero() {
  return (
    <section className="min-h-screen">
      <h1>Build Something Amazing</h1>
      <p>Let's create together!</p>
    </section>
  );
}`,
  "projects.tsx": `export const featuredProjects = [
  "CHID Blacklist Portal",
  "CS50x Bookings System",
  "Flask Puzzle Web App",
  "Delivery COD Portal"
];`,
  "skills.tsx": `export const stack = {
  frontend: ["Next.js", "React", "TypeScript"],
  backend: ["Spring Boot", "Node.js", "Python"],
};`,
};

type TabKey = keyof typeof CODE_TABS;

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>("about.tsx");
  const [activeBottomTab, setActiveBottomTab] = useState<
    "Terminal" | "Problems" | "Output"
  >("Terminal");

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
      </div>

      {/* Far Left VS Code Activity Bar */}
      <div className="hidden lg:flex flex-col items-center gap-6 py-8 px-3 border-r border-purple-500/15 bg-[#070510]/60 self-stretch text-gray-500">
        <Files className="w-5 h-5 text-purple-400 cursor-pointer" />
        <Search className="w-5 h-5 hover:text-gray-300 cursor-pointer transition-colors" />
        <GitBranch className="w-5 h-5 hover:text-gray-300 cursor-pointer transition-colors" />
        <Blocks className="w-5 h-5 hover:text-gray-300 cursor-pointer transition-colors" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Intro */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium">
            <Code2 className="w-3.5 h-3.5 text-purple-400" />
            {PERSONAL_INFO.role}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            Hi, I&apos;m <br />
            <motion.span
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
              className="inline-block text-transparent bg-clip-text bg-linear-to-r from-white via-purple-200 to-purple-500"
            >
              {PERSONAL_INFO.name.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 40,
                      rotateX: -90,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transition: {
                        duration: 0.5,
                        ease: "easeOut",
                      },
                    },
                  }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/30 transition-all hover:scale-105"
            >
              View My Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-purple-500/30 text-white font-medium text-sm transition-all"
            >
              <Mail className="w-4 h-4 text-purple-400" />
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/40 text-gray-300 hover:text-white transition-all"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: IDE Window with Explorer & Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-7 relative"
        >
          <div className="rounded-2xl bg-[#110d20]/95 border border-purple-500/25 shadow-2xl shadow-purple-950/60 backdrop-blur-xl overflow-hidden">
            {/* Top Window Bar (macOS dots + File Tabs) */}
            <div className="flex items-center border-b border-white/10 bg-[#0b0816] px-4 pt-2.5 gap-4 overflow-x-auto">
              {/* Traffic Lights */}
              <div className="flex items-center gap-2 pb-2.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>

              {/* Editor Tabs */}
              <div className="flex items-center gap-1.5">
                {(Object.keys(CODE_TABS) as TabKey[]).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex items-center gap-2 px-3.5 py-2 text-xs font-mono rounded-t-lg border-t border-x transition-colors whitespace-nowrap ${
                        isActive
                          ? "bg-[#151029] text-white border-white/10"
                          : "bg-transparent text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/2]"
                      }`}
                    >
                      {tab === "about.tsx" && (
                        <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                      )}
                      {tab === "projects.tsx" && (
                        <Folder className="w-3.5 h-3.5 text-gray-400" />
                      )}
                      {tab === "skills.tsx" && (
                        <Box className="w-3.5 h-3.5 text-sky-400" />
                      )}
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* IDE Body: File Explorer + Code Editor & Terminal */}
            <div className="grid grid-cols-12">
              {/* Left File Explorer Sidebar */}
              <div className="hidden sm:block sm:col-span-4 border-r border-white/10 bg-[#0d091a] py-3 text-xs font-mono text-gray-400 select-none">
                <div className="flex items-center gap-1.5 px-3 py-1 text-gray-200">
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                  <FolderOpen className="w-3.5 h-3.5 text-sky-400" />
                  <span>src</span>
                </div>

                <div className="pl-5 space-y-0.5 mt-0.5">
                  <div className="flex items-center gap-1.5 px-2 py-1 hover:text-gray-200">
                    <ChevronRight className="w-3 h-3 text-gray-500" />
                    <Folder className="w-3.5 h-3.5 text-sky-400" />
                    <span>components</span>
                  </div>

                  {/* Open pages folder */}
                  <div>
                    <div className="flex items-center gap-1.5 px-2 py-1 text-gray-200">
                      <ChevronDown className="w-3 h-3 text-gray-500" />
                      <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>pages</span>
                    </div>

                    <div className="mt-0.5 space-y-0.5">
                      {(Object.keys(CODE_TABS) as TabKey[]).map((file) => (
                        <button
                          key={file}
                          onClick={() => setActiveTab(file)}
                          className={`w-full flex items-center gap-2 pl-7 pr-2 py-1 text-left transition-colors ${
                            activeTab === file
                              ? "bg-purple-500/20 text-white border-l-2 border-purple-400"
                              : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                          }`}
                        >
                          <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span className="truncate">{file}</span>
                        </button>
                      ))}

                      <div className="flex items-center gap-2 pl-7 pr-2 py-1 text-gray-400">
                        <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>layout.tsx</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1 hover:text-gray-200">
                    <Folder className="w-3.5 h-3.5 text-indigo-400" />
                    <span>lib</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 hover:text-gray-200">
                    <Folder className="w-3.5 h-3.5 text-purple-400" />
                    <span>styles</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 hover:text-gray-200">
                    <FileCode2 className="w-3.5 h-3.5 text-gray-400" />
                    <span className="truncate">next.config.mjs</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 hover:text-gray-200">
                    <FileJson className="w-3.5 h-3.5 text-amber-400" />
                    <span className="truncate">package.json</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Code Editor + Bottom Terminal */}
              <div className="col-span-12 sm:col-span-8 flex flex-col justify-between bg-[#130e24]">
                {/* Code Content */}
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto min-h-52.5">
                  {CODE_TABS[activeTab].split("\n").map((line, idx) => (
                    <div key={idx} className="flex hover:bg-white/2">
                      <span className="w-7 text-gray-600 select-none text-right pr-4 shrink-0">
                        {idx + 1}
                      </span>
                      <pre className="text-purple-100 whitespace-pre">
                        <code>{line}</code>
                      </pre>
                    </div>
                  ))}
                </div>

                {/* Integrated Terminal Panel */}
                <div className="border-t border-white/10 bg-[#0b0816]">
                  {/* Terminal Header Bar */}
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 text-[11px]">
                    <div className="flex items-center gap-4">
                      {(["Terminal", "Problems", "Output"] as const).map(
                        (item) => (
                          <button
                            key={item}
                            onClick={() => setActiveBottomTab(item)}
                            className={`pb-0.5 transition-colors ${
                              activeBottomTab === item
                                ? "text-white font-medium border-b border-purple-400"
                                : "text-gray-500 hover:text-gray-300"
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 text-gray-400">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        node
                      </span>
                      <Plus className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                      <Trash2 className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                      <ChevronUp className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
                    </div>
                  </div>

                  {/* Terminal Body Output */}
                  <div className="px-4 py-3 font-mono text-xs space-y-1.5 min-h-19">
                    {activeBottomTab === "Terminal" && (
                      <>
                        <div className="flex items-center gap-2 text-gray-200">
                          <span className="text-emerald-400">➜</span>
                          <span className="text-cyan-400 font-semibold">
                            portfolio
                          </span>
                          <span className="text-indigo-400">
                            git:(<span className="text-rose-400">main</span>)
                          </span>
                          <span className="text-gray-200">npm run dev</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Ready in 300ms</span>
                        </div>
                      </>
                    )}

                    {activeBottomTab === "Problems" && (
                      <div className="text-gray-500">
                        No problems have been detected in the workspace.
                      </div>
                    )}

                    {activeBottomTab === "Output" && (
                      <div className="text-gray-400">
                        [Next.js] Compiled successfully in 300ms.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16102e] border border-purple-500/40 shadow-xl text-xs font-medium text-purple-200"
          >
            <Code2 className="w-4 h-4 text-purple-400" />
            Code. Create. Inspire.
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
