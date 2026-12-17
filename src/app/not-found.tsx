
"use client";

import { motion } from "framer-motion";
import { Home, ArrowLeft, Terminal } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#090612] flex items-center justify-center px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 text-center max-w-xl">

        {/* 404 */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-8xl md:text-[160px] font-black tracking-tighter bg-linear-to-r from-purple-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent"
        >
          404
        </motion.h1>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#110D1F] border border-purple-500/20 rounded-xl p-5 text-left shadow-2xl shadow-purple-900/10"
        >
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />

            <span className="text-xs text-gray-500 ml-2">
              terminal
            </span>
          </div>

          <p className="text-sm text-purple-400 flex items-center gap-2">
            <Terminal size={15} />
            portfolio@htut:~$
          </p>

          <p className="text-sm text-gray-400 mt-3">
            Error: Page not found.
          </p>

          <p className="text-sm text-gray-500 mt-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mt-8">
            Oops! Lost in the Code?
          </h2>

          <p className="text-gray-400 text-sm mt-3 leading-6">
            Looks like you've reached an unknown destination.
            Let's get you back to the homepage.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-1 transition-all"
            >
              <Home size={17} />
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-purple-500/30 text-gray-300 text-sm hover:bg-purple-500/10 transition-all"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>

          </div>
        </motion.div>

        <p className="text-xs text-gray-600 mt-12">
          © {new Date().getFullYear()} Htut Myat Aung
        </p>

      </div>
    </main>
  );
}
