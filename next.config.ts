"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ourFocus } from "@/content/placeholders";

/**
 * Our Focus — bridge section between About and Industries.
 * Three animated words pulse and fade in on scroll: Nature · Science · Innovation
 * Deep green background creates rhythm contrast from the sand About section.
 */
export default function OurFocus() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section
      id="focus"
      style={{
        background: "var(--color-primary)",
        padding: "var(--section-py) clamp(1.25rem, 6vw, 4rem)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Grain */}
      <div className="grain-overlay" style={{ opacity: 0.02 }} />

      <div
        ref={ref}
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 400,
            fontSize: "var(--text-body-lg)",
            color: "rgba(250,250,248,0.45)",
            marginBottom: "3rem",
            letterSpacing: "0.04em",
          }}
        >
          {ourFocus.eyebrow}
        </motion.p>

        {/* Three animated words */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "clamp(1rem, 3vw, 2.5rem)",
            alignItems: "baseline",
          }}
        >
          {ourFocus.words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : {}
              }
              transition={{
                duration: 0.8,
                delay: 0.3 + i * 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                fontSize: "var(--text-heading)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color:
                  i === 0
                    ? "var(--color-white)"
                    : i === 1
                    ? "rgba(250,250,248,0.6)"
                    : "rgba(250,250,248,0.35)",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Thin divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(250,250,248,0.2), transparent)",
            marginTop: "4rem",
            transformOrigin: "center",
          }}
        />
      </div>
    </section>
  );
}
