"use client";

import { useTransform, MotionValue } from "framer-motion";
import { motion } from "framer-motion";

interface DNAThreadProps {
  /** 0-1 scroll progress within the industries section */
  progress: MotionValue<number>;
}

/**
 * Bio-particle DNA thread.
 *
 * A curved SVG path runs down the right side of the Industries section.
 * A glowing dot travels along it, driven by scroll progress.
 * Color shifts: teal (Aquaculture) → amber (Poultry) → sage (Human Wellness)
 *
 * The thread is decorative and hidden on small screens.
 */
export default function DNAThread({ progress }: DNAThreadProps) {
  // Map scroll progress → Y position (0 = top, 100 = bottom of SVG path)
  const dotY = useTransform(progress, [0.05, 0.92], [0, 280]);

  // Color transitions: teal → amber → sage
  const dotColor = useTransform(
    progress,
    [0.05, 0.38, 0.62, 0.92],
    ["#0A6B61", "#0A6B61", "#D97706", "#4A7C59"]
  );

  const dotGlow = useTransform(
    progress,
    [0.05, 0.38, 0.62, 0.92],
    [
      "0 0 12px 4px rgba(10,107,97,0.7)",
      "0 0 12px 4px rgba(10,107,97,0.7)",
      "0 0 12px 4px rgba(217,119,6,0.7)",
      "0 0 12px 4px rgba(74,124,89,0.7)",
    ]
  );

  return (
    <div
      aria-hidden="true"
      className="absolute right-8 top-0 bottom-0 hidden lg:flex items-start justify-center z-20 pointer-events-none"
      style={{ width: 40 }}
    >
      <svg
        width="40"
        height="100%"
        viewBox="0 0 40 300"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 w-full h-full"
      >
        {/* Subtle dashed guide line */}
        <path
          d="M20 0 C 30 50, 10 100, 20 150 C 30 200, 10 250, 20 300"
          stroke="rgba(250,250,248,0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        {/* Glowing strand */}
        <path
          d="M20 0 C 30 50, 10 100, 20 150 C 30 200, 10 250, 20 300"
          stroke="rgba(250,250,248,0.05)"
          strokeWidth="2"
        />
      </svg>

      {/* Traveling dot */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          translateX: "-50%",
          translateY: dotY,
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: dotColor,
          boxShadow: dotGlow,
          zIndex: 25,
        }}
      />
    </div>
  );
}
