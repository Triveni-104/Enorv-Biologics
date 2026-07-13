"use client";

import { careers } from "@/content/placeholders";
import FadeUp from "@/components/animations/FadeUp";

/**
 * Careers section — dark background, minimal centered layout.
 * TODO: Replace with careers portal when positions are available (see content/placeholders.ts)
 */
export default function Careers() {
  return (
    <section
      id="careers"
      style={{
        background: "var(--color-dark)",
        padding: "var(--section-py) clamp(1.25rem, 6vw, 4rem)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <FadeUp>
          <p className="eyebrow" style={{ color: "rgba(250,250,248,0.35)", marginBottom: "2rem" }}>
            Join Us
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
              marginBottom: "1.75rem",
            }}
          >
            {careers.heading}
          </h2>
        </FadeUp>

        {/* TODO: Replace with actual careers information */}
        <FadeUp delay={0.2}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "var(--text-body-lg)",
              color: "rgba(250,250,248,0.5)",
              lineHeight: 1.75,
              marginBottom: "3rem",
            }}
          >
            {careers.body}
          </p>
        </FadeUp>

        {/* CTA */}
        {/* TODO: Update ctaHref in content/placeholders.ts when careers portal is ready */}
        <FadeUp delay={0.3}>
          <a
            href={careers.ctaHref}
            id="careers-cta"
            style={{
              display: "inline-block",
              background: "transparent",
              border: "1px solid rgba(250,250,248,0.2)",
              color: "var(--color-white)",
              fontFamily: "var(--font-sans)",
              fontWeight: 500,
              fontSize: "0.875rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "0.875rem 2.25rem",
              borderRadius: "100px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "rgba(250,250,248,0.08)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor =
                "rgba(250,250,248,0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background =
                "transparent";
              (e.currentTarget as HTMLAnchorElement).style.borderColor =
                "rgba(250,250,248,0.2)";
            }}
          >
            {careers.cta}
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
