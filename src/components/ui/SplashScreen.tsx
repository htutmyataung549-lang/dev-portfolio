"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Terminal } from "lucide-react";
import Snowfall from "../SnowFall";

interface SplashScreenProps {
  onComplete: () => void;
}



export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const interval = 20;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100);

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(onComplete, 400);
        }

        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.7 }}
        className="fixed inset-0 z-99999 flex items-center justify-center bg-[#090612]"
      >
        <Snowfall />
        {/* Background Glow */}
        <div className="absolute w-100 h-100 bg-purple-600/10 blur-[130px] rounded-full" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative mb-8"
          >
            <div className="w-24 h-24 rounded-3xl bg-linear-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.35)]">
              <Code2 className="w-12 h-12 text-white" />
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "linear",
              }}
              className="absolute -inset-3 rounded-[30px] border-2 border-transparent border-t-purple-400 border-r-indigo-400"
            />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl sm:text-3xl font-bold text-white tracking-[0.15em]"
          >
            HTUT MYAT AUNG
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm text-purple-400 mt-3 tracking-widest"
          >
            FULL STACK DEVELOPER
          </motion.p>

          {/* Progress */}
          <div className="w-64 mt-10">
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-2">
                <Terminal size={13} />
                Initializing...
              </span>

              <span>{Math.round(progress)}%</span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-purple-500 to-indigo-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[11px] text-gray-600 mt-8"
          >
            Building Digital Experiences
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
