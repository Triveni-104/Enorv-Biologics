"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { hero } from "@/content/placeholders";
import BlobBackground from "@/components/graphics/BlobBackground";
import FloatingParticles from "@/components/graphics/FloatingParticles";

/** Stagger container for letter animations */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.3,
    },
  },
};

const letterVariant = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function AnimatedWord({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="show"
      style={{ display: "inline-flex", flexWrap: "nowrap" }}
      className={className}
    >
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={letterVariant} style={{ display: "inline-block" }}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  const handleExplore = () => {
    const el = document.querySelector("#about");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: "relative",
        height: "100svh",
        minHeight: 600,
        background: "var(--color-primary)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Grain texture */}
      <div className="grain-overlay" />

      {/* Blob background */}
      <BlobBackground />

      {/* Particles */}
      <FloatingParticles />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "0 clamp(1.25rem, 5vw, 3rem)",
          maxWidth: 1100,
        }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
            fontSize: "var(--text-label)",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(250,250,248,0.5)",
            marginBottom: "1.75rem",
          }}
        >
          ENORV BIOLOGICS PVT LTD
        </motion.p>

        {/* Heading line 1 */}
        <h1
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: "var(--color-white)",
            fontSize: "var(--text-hero)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0 0.35em",
          }}
        >
          <AnimatedWord text={hero.line1} />
          <AnimatedWord text={hero.line2} />
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 300,
            fontSize: "var(--text-body-lg)",
            color: "rgba(250,250,248,0.65)",
            marginTop: "2rem",
            maxWidth: 520,
            margin: "2rem auto 0",
            lineHeight: 1.65,
          }}
        >
          {hero.subtitle}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ marginTop: "3.5rem" }}
        >
          <button
            id="hero-cta"
            onClick={handleExplore}
            aria-label="Explore — scroll to next section"
            style={{
              background: "transparent",
              border: "1px solid rgba(250,250,248,0.3)",
              color: "var(--color-white)",
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "0.875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "0.875rem 2.5rem",
              borderRadius: "100px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(250,250,248,0.1)";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(250,250,248,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(250,250,248,0.3)";
            }}
          >
            {hero.cta}
            <span style={{ fontSize: "1rem" }}>↓</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 48,
            background:
              "linear-gradient(to bottom, transparent, rgba(250,250,248,0.4))",
            margin: "0 auto",
          }}
        />
      </motion.div>
    </section>
  );
}
