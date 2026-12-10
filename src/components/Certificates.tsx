"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, CheckCircle, X, ZoomIn } from "lucide-react";
import { CERTIFICATES_DATA } from "@/data/portfolioData";

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="certificates" className="py-20 border-t border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-purple-400 font-mono text-sm">
            // 04. Credentials
          </span>

          <h2 className="text-3xl font-bold text-white mt-2">
            Licenses & Certifications
          </h2>

          <p className="text-gray-400 text-sm mt-2">
            Technical certifications and professional learning achievements.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {CERTIFICATES_DATA.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="relative rounded-2xl bg-[#0e0a1f]/90 border border-purple-500/20 hover:border-purple-500/50 transition-all overflow-hidden"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.badgeColor}`}
              />

              {/* Certificate Image */}
              <button
                type="button"
                onClick={() => cert.image && setSelectedImage(cert.image)}
                disabled={!cert.image}
                className="relative w-full h-48 bg-[#17112d] overflow-hidden group cursor-zoom-in disabled:cursor-default"
                aria-label={`View ${cert.title} certificate`}
              >
                {cert.image ? (
                  <>
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                      <ZoomIn className="text-white opacity-0 group-hover:opacity-100 w-8 h-8 transition-opacity" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-3 text-gray-500">
                    <Award className="w-12 h-12 text-purple-400/50" />
                    <span className="text-xs">
                      Certificate Image Not Available
                    </span>
                  </div>
                )}
              </button>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Award className="w-6 h-6" />
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Completed
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mt-4 leading-snug">
                  {cert.title}
                </h3>

                <div className="flex items-center justify-between gap-2 text-xs text-purple-300 font-medium mt-2">
                  <span>{cert.issuer}</span>
                  <span className="text-gray-400">{cert.date}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-purple-500/15">
                  {cert.skills.map((skill: string) => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl h-[80vh]"
            >
              <Image
                src={selectedImage}
                alt="Certificate preview"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
