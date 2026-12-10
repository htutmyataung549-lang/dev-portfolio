"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";

export interface AlertState {
  show: boolean;
  type: "success" | "error";
  title: string;
  message: string;
}

interface AlertToastProps {
  alert: AlertState;
  onClose: () => void;
}

export default function AlertToast({ alert, onClose }: AlertToastProps) {
  return (
    <AnimatePresence>
      {alert.show && (
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed top-6 right-6 z-50 max-w-sm w-full px-4 sm:px-0"
        >
          <div
            className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl ${
              alert.type === "success"
                ? "bg-[#120d24]/95 border-emerald-500/40 shadow-emerald-500/10"
                : "bg-[#120d24]/95 border-rose-500/40 shadow-rose-500/10"
            }`}
          >
            {alert.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            )}

            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">{alert.title}</h4>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                {alert.message}
              </p>
            </div>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Close alert"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
