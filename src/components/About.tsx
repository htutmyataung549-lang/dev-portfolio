"use client";

import { motion } from "framer-motion";
import { Terminal, Server, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <span className="text-purple-400 font-mono text-sm">// 01. About Me</span>
          <h2 className="text-3xl font-bold text-white mt-2">
            Building Scalable Systems & Modern Interfaces
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed">
            I am a Full-Stack Software Developer specializing in enterprise web
            applications, banking portals, and cloud-native deployments. From
            crafting responsive UIs with Next.js and Tailwind CSS to architecting
            robust backends with Java Spring Boot, Node.js, and PostgreSQL, I
            focus on clean code, security, and performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            {
              icon: Terminal,
              title: "Frontend Engineering",
              desc: "Interactive, accessible UIs built with Next.js, React, TypeScript, and Framer Motion.",
            },
            {
              icon: Server,
              title: "Backend Architecture",
              desc: "High-reliability APIs and microservices using Spring Boot, Node.js, Prisma, and PostgreSQL.",
            },
            // {
            //   icon: ShieldCheck,
            //   title: "DevOps & Automation",
            //   desc: "Containerized deployments and CI/CD pipelines with Docker, Kubernetes, Jenkins, and Linux.",
            // },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#0e0a1f]/70 border border-purple-500/20 hover:border-purple-500/50 transition-all"
            >
              <item.icon className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
