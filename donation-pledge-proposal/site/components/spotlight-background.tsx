"use client";

import React from "react";
import { motion } from "framer-motion";

const spot = (color: string): React.CSSProperties => ({
  position: "absolute",
  width: "55vw",
  height: "55vw",
  borderRadius: "9999px",
  filter: "blur(90px)",
  background: `radial-gradient(circle, ${color}, transparent 60%)`,
});

export function SpotlightBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-80">
      <motion.div
        style={{ ...spot("rgba(108,92,231,0.22)"), top: "25%", left: "18%" }}
        initial={{ x: "-50%", y: "-50%", rotate: "0deg" }}
        animate={{
          x: ["-50%", "-30%", "-70%", "-50%"],
          y: ["-50%", "-70%", "-30%", "-50%"],
          rotate: ["0deg", "15deg", "-15deg", "0deg"],
        }}
        transition={{ duration: 12, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        style={{ ...spot("rgba(45,212,191,0.18)"), top: "40%", left: "55%" }}
        initial={{ x: "0%", y: "0%", rotate: "0deg" }}
        animate={{
          x: ["0%", "20%", "-20%", "0%"],
          y: ["0%", "30%", "10%", "0%"],
          rotate: ["-20deg", "0deg", "20deg", "-20deg"],
        }}
        transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay: 3 }}
      />
      <motion.div
        style={{ ...spot("rgba(59,130,246,0.18)"), top: "15%", left: "78%" }}
        initial={{ x: "0%", y: "0%", rotate: "10deg" }}
        animate={{
          x: ["0%", "-30%", "10%", "0%"],
          y: ["0%", "-20%", "20%", "0%"],
          rotate: ["10deg", "-10deg", "25deg", "10deg"],
        }}
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay: 5 }}
      />
    </div>
  );
}
