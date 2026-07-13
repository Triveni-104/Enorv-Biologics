"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { industries } from "@/content/placeholders";
import DNAThread from "@/components/graphics/DNAThread";

/**
 * IndustriesNarrative — The centerpiece section.
 *
 * A 400vh tall container with a pinned viewport creates a scroll-driven
 * cinematic sequence:
 *   0–10%   "The Science Begins" fades in
 *   10–38%  Aquaculture panel crossfades in; DNA particle at top
 *   38–62%  Poultry crossfades; label dissolves & reforms; particle at mid
 *   62–88%  Human Wellness crossfades; particle at bottom
 *   88–100% "One Mission." fades in; all images dim
 *
 * TODO: Replace industry images in content/placeholders.ts when client photography is ready.
 */
export default function IndustriesNarrative() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // --- Opening title ---
  const openingOpacity = useTransform(scrollYProgress, [0, 0.06, 0.14], [0, 1, 0]);
  const openingY = useTransform(scrollYProgress, [0, 0.06, 0.14], [30, 0, -30]);

  // --- Panel opacities (crossfade) ---
  const aq_opacity = useTransform(scrollYProgress, [0.08, 0.18, 0.34, 0.42], [0, 1, 1, 0]);
  const po_opacity = useTransform(scrollYProgress, [0.34, 0.44, 0.60, 0.68], [0, 1, 1, 0]);
  const hw_opacity = useTransform(scrollYProgress, [0.60, 0.70, 0.84, 0.90], [0, 1, 1, 0]);

  // --- Panel text Y (slight upward drift for elegance) ---
  const aq_textY = useTransform(scrollYProgress, [0.08, 0.42], [20, -20]);
  const po_textY = useTransform(scrollYProgress, [0.34, 0.68], [20, -20]);
  const hw_textY = useTransform(scrollYProgress, [0.60, 0.90], [20, -20]);

  // --- Image scale (subtle zoom) ---
  const aq_scale = useTransform(scrollYProgress, [0.08, 0.42], [1.04, 1.12]);
  const po_scale = useTransform(scrollYProgress, [0.34, 0.68], [1.04, 1.12]);
  const hw_scale = useTransform(scrollYProgress, [0.60, 0.90], [1.04, 1.12]);

  // --- Closing title ---
  const closeOpacity = useTransform(scrollYProgress, [0.86, 0.93, 1], [0, 1, 1]);
  const closeY = useTransform(scrollYProgress, [0.86, 0.93], [30, 0]);

  const panels = [
    { data: industries.items[0], opacity: aq_opacity, textY: aq_textY, scale: aq_scale },
    { data: industries.items[1], opacity: po_opacity, textY: po_textY, scale: po_scale },
    { data: industries.items[2], opacity: hw_opacity, textY: hw_textY, scale: hw_scale },
  ];

  return (
    <div
      ref={containerRef}
      id="industries"
      style={{ position: "relative", height: "400vh" }}
    >
      {/* Sticky viewport */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "var(--color-dark)",
        }}
      >
        {/* DNA Thread particle */}
        <DNAThread progress={scrollYProgress} />

        {/* Opening phase — "The Science Begins" */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
            pointerEvents: "none",
            opacity: openingOpacity,
            y: openingY,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "var(--text-subheading)",
              color: "rgba(250,250,248,0.55)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {industries.opening}
          </p>
        </motion.div>

        {/* Industry panels (stacked, crossfading) */}
        {panels.map(({ data, opacity, textY, scale }) => (
          <motion.div
            key={data.id}
            style={{
              position: "absolute",
              inset: 0,
              opacity,
            }}
          >
            {/* Background image */}
            <motion.div
              style={{
                position: "absolute",
                inset: 0,
                scale,
              }}
            >
              {/* TODO: Replace with client-supplied high-resolution photography */}
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                sizes="100vw"
                priority={data.id === "aquaculture"}
                style={{ objectFit: "cover" }}
              />
            </motion.div>

            {/* Color overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: data.overlayColor,
              }}
            />

            {/* Dark vignette */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse 90% 80% at 50% 60%, transparent 30%, rgba(0,0,0,0.6) 100%)",
              }}
            />

            {/* Text content */}
            <motion.div
              style={{
                position: "absolute",
                bottom: "clamp(3.5rem, 8vh, 6rem)",
                left: "clamp(1.25rem, 6vw, 5rem)",
                right: "clamp(1.25rem, 6vw, 5rem)",
                y: textY,
              }}
            >
              {/* Industry label — large */}
              <h2
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  fontSize: "var(--text-heading)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  color: "var(--color-white)",
                  marginBottom: "1rem",
                }}
              >
                {data.label}
              </h2>
              {/* Subtitle */}
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: "var(--text-body-lg)",
                  color: "rgba(250,250,248,0.7)",
                  maxWidth: 480,
                  lineHeight: 1.6,
                }}
              >
                {data.subtitle}
              </p>

              {/* Panel index indicator */}
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  marginTop: "2rem",
                }}
              >
                {panels.map((p, idx) => (
                  <div
                    key={p.data.id}
                    style={{
                      width: data.id === p.data.id ? 28 : 8,
                      height: 2,
                      borderRadius: 2,
                      background:
                        data.id === p.data.id
                          ? "var(--color-white)"
                          : "rgba(250,250,248,0.3)",
                      transition: "width 0.3s ease",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Closing phase — "One Mission." */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
            pointerEvents: "none",
            opacity: closeOpacity,
            y: closeY,
            background: "rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "var(--text-label)",
                color: "rgba(250,250,248,0.45)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Three industries.
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                fontSize: "var(--text-heading)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "var(--color-white)",
              }}
            >
              {industries.closing}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
