"use client";

import { contact } from "@/content/placeholders";
import FadeUp from "@/components/animations/FadeUp";

/**
 * Contact section — deep green background.
 * Premium closing with strong headline and minimal contact details.
 * TODO: Add phone and address when available (see content/placeholders.ts)
 */
export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: "var(--color-primary)",
        padding: "var(--section-py) clamp(1.25rem, 6vw, 4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="grain-overlay" style={{ opacity: 0.025 }} />

      {/* Radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-30%",
          right: "-10%",
          width: "55vw",
          height: "55vw",
          background:
            "radial-gradient(circle, rgba(10,107,97,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Headline */}
        <FadeUp>
          <h2
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              fontSize: "var(--text-heading)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--color-white)",
              marginBottom: "clamp(3rem, 6vw, 5rem)",
              maxWidth: "14ch",
            }}
          >
            {contact.headline}{" "}
            <span style={{ color: "rgba(250,250,248,0.45)" }}>
              {contact.headlineAccent}
            </span>{" "}
            {contact.headlineSuffix}
          </h2>
        </FadeUp>

        {/* Contact details grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "clamp(2rem, 4vw, 4rem)",
          }}
        >
          {/* Company */}
          <FadeUp delay={0.1}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "var(--text-label)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(250,250,248,0.4)",
                  marginBottom: "0.75rem",
                }}
              >
                Company
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  fontSize: "var(--text-body-lg)",
                  color: "var(--color-white)",
                  letterSpacing: "0.04em",
                  lineHeight: 1.4,
                }}
              >
                {contact.company}
              </p>
            </div>
          </FadeUp>

          {/* Email */}
          <FadeUp delay={0.15}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "var(--text-label)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(250,250,248,0.4)",
                  marginBottom: "0.75rem",
                }}
              >
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                id="contact-email"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  fontSize: "var(--text-body-lg)",
                  color: "rgba(250,250,248,0.85)",
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(250,250,248,0.2)",
                  paddingBottom: "2px",
                  transition: "color 0.25s, border-color 0.25s",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-white)";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(250,250,248,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "rgba(250,250,248,0.85)";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(250,250,248,0.2)";
                }}
              >
                {contact.email}
              </a>
            </div>
          </FadeUp>

          {/* Phone */}
          {/* TODO: Update contact.phone in content/placeholders.ts when available */}
          <FadeUp delay={0.2}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "var(--text-label)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(250,250,248,0.4)",
                  marginBottom: "0.75rem",
                }}
              >
                Phone
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  fontSize: "var(--text-body-lg)",
                  color: "rgba(250,250,248,0.4)",
                  fontStyle: "italic",
                }}
              >
                {contact.phone ?? "Coming Soon"}
                {/* TODO: Replace with actual phone number */}
              </p>
            </div>
          </FadeUp>

          {/* Address */}
          {/* TODO: Update contact.address in content/placeholders.ts when available */}
          <FadeUp delay={0.25}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 600,
                  fontSize: "var(--text-label)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(250,250,248,0.4)",
                  marginBottom: "0.75rem",
                }}
              >
                Address
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  fontSize: "var(--text-body-lg)",
                  color: "rgba(250,250,248,0.4)",
                  fontStyle: "italic",
                }}
              >
                {contact.address ?? "Coming Soon"}
                {/* TODO: Replace with actual registered address */}
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
