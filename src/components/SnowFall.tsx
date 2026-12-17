
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Snowflake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
}

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [screenHeight, setScreenHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      setScreenHeight(window.innerHeight);
    };

    updateHeight();

    window.addEventListener("resize", updateHeight);

    const flakes = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 4 + 4, //slow 4  + 4
      delay: Math.random() * 4,
      opacity: Math.random() * 0.5 + 0.3,
      drift: Math.random() * 100 - 50,
    }));

    setSnowflakes(flakes);

    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <div className="fixed inset-0 z-5 overflow-hidden pointer-events-none">
      {snowflakes.map((snow) => (
        <motion.div
          key={snow.id}
          initial={{ y: -20, x: 0, opacity: 0 }}
          animate={{
            y: screenHeight + 30,
            x: snow.drift,
            opacity: [0, snow.opacity, snow.opacity, 0],
          }}
          transition={{
            duration: snow.duration,
            delay: snow.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: 0,
            left: `${snow.left}%`,
            width: snow.size,
            height: snow.size,
            borderRadius: "50%",
            backgroundColor: "white",
            boxShadow: "0 0 8px rgba(255,255,255,0.8)",
          }}
        />
      ))}
    </div>
  );
}
