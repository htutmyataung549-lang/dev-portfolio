
"use client";

import { motion } from "framer-motion";
import { Code2, Terminal } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090612]">

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative mb-8"
      >
        <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.3)]">
          <Code2 size={38} className="text-white" />
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "linear",
          }}
          className="absolute -inset-3 rounded-3xl border-2 border-transparent border-t-purple-500 border-r-indigo-500"
        />
      </motion.div>

      {/* Name */}
      <h2 className="text-xl font-bold text-white tracking-wider">
        HTUT MYAT AUNG
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        Full Stack Developer
      </p>

      {/* Loading Bar */}
      <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-8">
        <motion.div
          className="h-full bg-linear-to-r from-purple-500 to-indigo-500"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: "easeInOut",
          }}
        />
      </div>

      <p className="text-xs text-gray-600 mt-4 flex items-center gap-2">
        <Terminal size={13} />
        Initializing portfolio...
      </p>
    </div>
  );
}
