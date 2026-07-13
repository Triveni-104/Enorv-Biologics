"use client";

import { navLinks, brandTagline } from "@/content/navigation";
import { footer } from "@/content/placeholders";

/**
 * Minimal footer — deep green background with wordmark and tagline.
 * TODO: Add social media links when client social accounts are active (see content/placeholders.ts)
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      style={{
        background: "var(--color-primary)",
        padding: "clamp(3rem, 6vw, 5rem) clamp(1.25rem, 6vw, 4rem) 2.5rem",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "3rem",
            justifyContent: "space-between",
            alignItems: "flex-start",
            borderBottom: "1px solid rgba(250,250,248,0.12)",
            paddingBottom: "3rem",
            marginBottom: "2rem",
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontWeight: 800,
                fontSize: "1.15rem",
                letterSpacing: "0.14em",
                color: "var(--color-white)",
                marginBottom: "0.75rem",
              }}
            >
              {footer.brand}
            </p>
            <p
              style={{
                fontWeight: 300,
                fontSize: "0.875rem",
                color: "rgba(250,250,248,0.55)",
                lineHeight: 1.9,
                whiteSpace: "pre-line",
              }}
            >
              {brandTagline}
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "rgba(250,250,248,0.65)",
                      textDecoration: "none",
                      letterSpacing: "0.04em",
                      transition: "color 0.25s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-white)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "rgba(250,250,248,0.65)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <p
          style={{
            fontSize: "0.75rem",
            color: "rgba(250,250,248,0.35)",
            letterSpacing: "0.04em",
          }}
        >
          {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
