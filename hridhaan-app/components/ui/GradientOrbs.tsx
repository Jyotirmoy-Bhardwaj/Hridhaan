"use client";

import { motion } from "framer-motion";

export default function GradientOrbs() {
  return (
    <div className="orb-container">
      <motion.div
        className="orb orb-blue"
        style={{ top: "-20%", left: "10%" }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-violet"
        style={{ top: "10%", right: "5%" }}
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 40, -15, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-green"
        style={{ bottom: "-10%", left: "40%" }}
        animate={{
          x: [0, 25, -35, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
