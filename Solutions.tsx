"use client";

import { about } from "@/content/placeholders";
import FadeUp from "@/components/animations/FadeUp";

/**
 * About section — warm sand background.
 * TODO: Replace about.body with actual company description (see content/placeholders.ts)
 */
export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "var(--color-bg)",
        padding: "var(--section-py) clamp(1.25rem, 6vw, 4rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
        }}
      >
        {/* Eyebrow */}
        <FadeUp delay={0}>
          <p className="eyebrow" style={{ color: "var(--color-accent)" }}>
            About
          </p>
        </FadeUp>

        {/* Heading */}
        <FadeUp delay={0.1}>
          <h2
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: "var(--text-heading)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--color-dark)",
              maxWidth: "14ch",
            }}
          >
            {about.heading}
          </h2>
        </FadeUp>

        {/* Body */}
        <FadeUp delay={0.2}>
          <div
            style={{
              maxWidth: 680,
            }}
          >
            {/* TODO: Replace with actual company description from client */}
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: "var(--text-body-lg)",
                color: "var(--color-muted)",
                lineHeight: 1.8,
              }}
            >
              {about.body}
            </p>
          </div>
        </FadeUp>

        {/* Decorative rule */}
        <FadeUp delay={0.3}>
          <div
            style={{
              width: 60,
              height: 2,
              background: "var(--color-primary)",
              borderRadius: 2,
            }}
          />
        </FadeUp>
      </div>
    </section>
  );
}
