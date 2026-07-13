"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, brandName, ctaLabel } from "@/content/navigation";

/**
 * Minimal sticky navbar.
 * — Transparent on the hero section
 * — Gains sand background + backdrop blur on scroll
 * — Mobile: hamburger menu
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.4s ease, box-shadow 0.4s ease",
        background: scrolled
          ? "rgba(240,237,228,0.88)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled
          ? "0 1px 0 rgba(0,0,0,0.06)"
          : "none",
      }}
    >
      <nav
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 4vw, 3rem)",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-sans)",
            fontWeight: 800,
            fontSize: "1.15rem",
            letterSpacing: "0.14em",
            color: scrolled ? "var(--color-primary)" : "var(--color-white)",
            transition: "color 0.3s ease",
          }}
          aria-label="ENORV BIOLOGICS — scroll to top"
        >
          {brandName}
        </button>

        {/* Desktop nav */}
        <ul
          style={{
            display: "flex",
            gap: "clamp(1.5rem, 3vw, 2.5rem)",
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  letterSpacing: "0.04em",
                  color: scrolled
                    ? "var(--color-dark)"
                    : "rgba(250,250,248,0.8)",
                  transition: "color 0.3s ease, opacity 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.opacity = "1")
                }
              >
                {link.label}
              </button>
            </li>
          ))}

          {/* CTA */}
          <li>
            <button
              onClick={() => handleNav("#contact")}
              style={{
                background: scrolled
                  ? "var(--color-primary)"
                  : "rgba(250,250,248,0.12)",
                border: `1px solid ${scrolled ? "var(--color-primary)" : "rgba(250,250,248,0.25)"}`,
                color: "var(--color-white)",
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: "0.8125rem",
                letterSpacing: "0.06em",
                padding: "0.5rem 1.25rem",
                borderRadius: "100px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "var(--color-accent)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = scrolled
                  ? "var(--color-primary)"
                  : "rgba(250,250,248,0.12)";
                (e.currentTarget as HTMLElement).style.borderColor = scrolled
                  ? "var(--color-primary)"
                  : "rgba(250,250,248,0.25)";
              }}
              id="nav-cta"
            >
              {ctaLabel}
            </button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: 4,
          }}
          className="flex md:hidden"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 22,
                height: 1.5,
                borderRadius: 2,
                background: scrolled
                  ? "var(--color-dark)"
                  : "var(--color-white)",
                transition: "all 0.3s ease",
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translate(4.5px, 4.5px)"
                    : menuOpen && i === 2
                    ? "rotate(-45deg) translate(4.5px, -4.5px)"
                    : menuOpen && i === 1
                    ? "scaleX(0)"
                    : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{
              background: "var(--color-bg)",
              borderTop: "1px solid rgba(0,0,0,0.06)",
              padding: "1.5rem clamp(1.25rem, 4vw, 3rem) 2rem",
            }}
          >
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: "1.1rem",
                      color: "var(--color-dark)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleNav("#contact")}
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--color-white)",
                    border: "none",
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "100px",
                    cursor: "pointer",
                    letterSpacing: "0.06em",
                    marginTop: "0.5rem",
                    display: "inline-block",
                  }}
                >
                  {ctaLabel}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
