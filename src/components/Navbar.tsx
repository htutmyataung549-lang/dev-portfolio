"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090612]/80 backdrop-blur-md border-b border-purple-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-linear-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform">
            HM
          </div>
          <span className="font-semibold text-white tracking-tight">
            {PERSONAL_INFO.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActive(item.label)}
              className={`relative py-1 text-sm font-medium transition-colors ${
                active === item.label
                  ? "text-white"
                  : "text-gray-400 hover:text-purple-300"
              }`}
            >
              {item.label}
              {active === item.label && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 right-0 -bottom-1 h-0.5 bg-purple-500 rounded-full shadow-[0_0_8px_#a855f7]"
                />
              )}
            </a>
          ))}
        </nav>

        <a
          href={PERSONAL_INFO.resumeUrl}
          download="Htut Myat Aung (FullStack Developer).pdf"
          className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium"
        >
          <FileText className="w-4 h-4" />
          Download Resume
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-300 hover:text-white p-2"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-[#0e091d] border-b border-purple-500/20 px-4 py-4 space-y-3"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setActive(item.label);
                setMobileOpen(false);
              }}
              className="block py-2 text-sm text-gray-300 hover:text-purple-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-2 rounded-lg bg-purple-600 text-white text-sm font-medium"
          >
            Download Resume
          </a>
        </motion.div>
      )}
    </header>
  );
}
