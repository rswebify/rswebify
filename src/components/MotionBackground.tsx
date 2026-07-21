import React from "react";
import { motion } from "motion/react";

export default function MotionBackground() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden bg-slate-50/30" id="rs-webify-motion-bg">
      {/* Modern High-Tech Animated Grid Grid Overlay */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:5rem_5rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.2 }}
      />

      {/* Floating Soft Radial Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Orb 1: Luxury Indigo/Blue Glow */}
        <motion.div
          className="absolute w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-gradient-to-tr from-blue-200/35 via-indigo-100/30 to-transparent blur-[90px] sm:blur-[130px]"
          animate={{
            x: [0, 90, -70, 0],
            y: [0, -100, 80, 0],
            rotate: [0, 120, 240, 360],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            top: "-10%",
            left: "10%",
            willChange: "transform",
          }}
        />

        {/* Orb 2: Elegant Orchid/Pink Glow */}
        <motion.div
          className="absolute w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-gradient-to-br from-purple-200/25 via-pink-100/20 to-transparent blur-[80px] sm:blur-[120px]"
          animate={{
            x: [0, -100, 90, 0],
            y: [0, 90, -100, 0],
            rotate: [360, 240, 120, 0],
            scale: [1, 0.95, 1.15, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            bottom: "10%",
            right: "5%",
            willChange: "transform",
          }}
        />

        {/* Orb 3: Fresh Cyan/Teal Glow */}
        <motion.div
          className="absolute w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-gradient-to-tr from-cyan-200/20 via-blue-100/15 to-transparent blur-[70px] sm:blur-[110px]"
          animate={{
            x: [0, 70, -50, 0],
            y: [0, 60, -80, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            top: "40%",
            left: "35%",
            willChange: "transform",
          }}
        />
      </div>

      {/* Grid fade masks for smoother blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/10 via-transparent to-slate-50/40" />
    </div>
  );
}
