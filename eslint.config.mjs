"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { mission } from "@/content/placeholders";
import FadeUp from "@/components/animations/FadeUp";

/**
 * Mission section — deep green background, split layout.
 * Left: Heading + word-stagger body text.
 * Right: Scientific DNA/probiotic illustration.
 * TODO: Replace mission text and illustration (see content/placeholders.ts)
 */
export default function Mission() {
  const wordsRef = useRef<HTMLDivElement>(null);
  const wordsInView = useInView(wordsRef, { once: true, margin: "-15% 0px" });

  // TODO: Replace with actual mission statement from client
  const words = mission.body.split(" ");

  return (
    <section
      id="mission"
      style={{
        background: "var(--color-primary)",
        padding: "var(--section-py) clamp(1.25rem, 6vw, 4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="grain-overlay" style={{ opacity: 0.02 }} />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "4rem",
          alignItems: "center",
        }}
        className="lg:grid-cols-2"
      >
        {/* Left — text */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <FadeUp>
            <p
              className="eyebrow"
              style={{ color: "rgba(250,250,248,0.45)", marginBottom: "2rem" }}
            >
              {mission.eyebrow}
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                fontSize: "var(--text-heading)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "var(--color-white)",
                marginBottom: "2.5rem",
              }}
            >
              Our Mission
            </h2>
          </FadeUp>

          {/* Word-by-word stagger */}
          {/* TODO: Replace body text with final approved mission statement */}
          <div ref={wordsRef} style={{ maxWidth: 560 }}>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "var(--text-body-lg)",
                color: "rgba(250,250,248,0.55)",
                lineHeight: 1.8,
              }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.2 }}
                  animate={wordsInView ? { opacity: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.04,
                    ease: "easeOut",
                  }}
                  style={{ display: "inline-block", marginRight: "0.28em" }}
                >
                  {word}
                </motion.span>
              ))}
            </p>
          </div>
        </div>

        {/* Right — illustration */}
        {/* TODO: Replace mission-art.png with client-approved scientific illustration */}
        <FadeUp delay={0.2}>
          <div
            style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "4/5",
              maxHeight: 560,
              boxShadow:
                "0 0 80px rgba(10,107,97,0.3), 0 0 0 1px rgba(250,250,248,0.06)",
            }}
          >
            <Image
              src={mission.image}
              alt={mission.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            {/* Vignette */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,71,65,0.2), transparent 40%, rgba(0,71,65,0.4))",
              }}
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
