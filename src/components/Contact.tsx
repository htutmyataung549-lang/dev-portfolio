"use client";

import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  Send,
  Loader2,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import type { AlertState } from "@/components/AlertToast";

// Validation Schema
const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),

  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be 150 characters or fewer."),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactProps {
  triggerAlert?: Dispatch<SetStateAction<AlertState>>;
}

const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const distance = 90 + (i % 4) * 42;
  const colors = [
    "bg-purple-400",
    "bg-fuchsia-400",
    "bg-indigo-400",
    "bg-emerald-400",
    "bg-amber-300",
    "bg-sky-400",
  ];

  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 35,
    rotate: (i % 2 === 0 ? 1 : -1) * (140 + i * 18),
    color: colors[i % colors.length],
    size: i % 3 === 0 ? "w-2.5 h-2.5 rounded-full" : "w-2 h-3 rounded-xs",
  };
});

export default function Contact({ triggerAlert }: ContactProps) {
  const [celebrating, setCelebrating] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const triggerCelebration = () => {
    setCelebrating(true);
    setTimeout(() => {
      setCelebrating(false);
    }, 3200);
  };

  // Submit Contact Form
  const onSubmit = async (data: ContactFormData) => {
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        triggerAlert?.({
          show: true,
          type: "error",
          title: "Configuration Error",
          message: "Web3Forms API Key is missing.",
        });
        toast.error("Web3Forms API Key is missing.");
        return;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          from_name: data.name,
          replyto: data.email,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        triggerAlert?.({
          show: true,
          type: "success",
          title: "Message Sent!",
          message: "Thank you! I'll get back to you soon.",
        });
        triggerCelebration();
        reset();
      } else {
        const errorMsg = result.message || "Please try again later.";
        triggerAlert?.({
          show: true,
          type: "error",
          title: "Submission Failed",
          message: errorMsg,
        });
        toast.error("Submission Failed", {
          description: errorMsg,
        });
      }
    } catch {
      const networkMsg =
        "Unable to connect. Please check your internet connection.";
      triggerAlert?.({
        show: true,
        type: "error",
        title: "Network Error",
        message: networkMsg,
      });
      toast.error("Network Error", {
        description: networkMsg,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 border-t border-purple-500/10 overflow-hidden"
    >
      {/* Celebration Overlay */}
      <AnimatePresence>
        {celebrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            {/* Confetti Burst */}
            <div className="relative flex items-center justify-center">
              {CONFETTI_PIECES.map((piece) => (
                <motion.span
                  key={piece.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                  animate={{
                    x: piece.x,
                    y: piece.y + 65,
                    scale: [0.6, 1.15, 0.8],
                    opacity: [1, 1, 0],
                    rotate: piece.rotate,
                  }}
                  transition={{
                    duration: 1.45,
                    ease: "easeOut",
                  }}
                  className={`absolute ${piece.color} ${piece.size}`}
                />
              ))}

              {/* Celebration Banner Card */}
              <motion.div
                initial={{ scale: 0.7, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.85, y: -15, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-[#140e2b]/95 border border-purple-400/40 shadow-2xl shadow-purple-900/60 backdrop-blur-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                    <span>Message Sent!</span>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                  <p className="text-xs text-purple-200/80 mt-0.5">
                    Thanks for reaching out. I&apos;ll reply soon!
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-purple-400 font-mono text-sm">
              // 05. Get In Touch
            </span>

            <h2 className="text-3xl font-bold text-white">
              Let&apos;s Work Together
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              Have a project in mind or looking for a Full-Stack Developer?
              Send me a message and let&apos;s build something great together.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{PERSONAL_INFO.email}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Yangon, Myanmar</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0e0a1f]/90 border border-purple-500/25 space-y-5"
          >
            {/* Name & Email */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  Your Name
                </label>

                <input
                  {...register("name")}
                  type="text"
                  placeholder="Enter your name or company name"
                  autoComplete="name"
                  className={`w-full px-4 py-3 rounded-xl bg-[#080512] border text-white text-sm focus:outline-none transition-colors ${
                    errors.name
                      ? "border-red-500"
                      : "border-purple-500/25 focus:border-purple-500"
                  }`}
                />

                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  Your Email
                </label>

                <input
                  {...register("email")}
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={`w-full px-4 py-3 rounded-xl bg-[#080512] border text-white text-sm focus:outline-none transition-colors ${
                    errors.email
                      ? "border-red-500"
                      : "border-purple-500/25 focus:border-purple-500"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-2">
                Subject
              </label>

              <input
                {...register("subject")}
                type="text"
                placeholder="Project Inquiry / Job Opportunity"
                className={`w-full px-4 py-3 rounded-xl bg-[#080512] border text-white text-sm focus:outline-none transition-colors ${
                  errors.subject
                    ? "border-red-500"
                    : "border-purple-500/25 focus:border-purple-500"
                }`}
              />

              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-2">
                Message
              </label>

              <textarea
                {...register("message")}
                rows={4}
                placeholder="Hi, I'd love to talk about a project..."
                className={`w-full px-4 py-3 rounded-xl bg-[#080512] border text-white text-sm focus:outline-none transition-colors resize-none ${
                  errors.message
                    ? "border-red-500"
                    : "border-purple-500/25 focus:border-purple-500"
                }`}
              />

              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/30 disabled:opacity-60 transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}