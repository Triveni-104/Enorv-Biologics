"use client";

/**
 * Animated radial blob background for the Hero section.
 * Two large soft blobs float and pulse — creates subtle depth.
 * Purely CSS animation — no JS — very performant.
 */
export default function BlobBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-[1]"
    >
      {/* Blob 1 — top-left accent */}
      <div
        className="blob"
        style={{
          position: "absolute",
          top: "-20%",
          left: "-15%",
          width: "clamp(400px, 60vw, 800px)",
          height: "clamp(400px, 60vw, 800px)",
          background:
            "radial-gradient(ellipse at center, rgba(10,107,97,0.35) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "blobFloat1 12s ease-in-out infinite",
          willChange: "transform",
        }}
      />
      {/* Blob 2 — bottom-right primary */}
      <div
        className="blob"
        style={{
          position: "absolute",
          bottom: "-25%",
          right: "-10%",
          width: "clamp(350px, 55vw, 700px)",
          height: "clamp(350px, 55vw, 700px)",
          background:
            "radial-gradient(ellipse at center, rgba(0,71,65,0.5) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "blobFloat2 15s ease-in-out infinite",
          willChange: "transform",
        }}
      />
      {/* Center radial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 70% at 50% 40%, transparent 40%, rgba(0,30,28,0.5) 100%)",
        }}
      />
      <style>{`
        @keyframes blobFloat1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(4%, 6%) scale(1.06); }
          66% { transform: translate(-3%, 3%) scale(0.96); }
        }
        @keyframes blobFloat2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(-5%, -4%) scale(1.08); }
          66% { transform: translate(3%, -6%) scale(0.95); }
        }
        @media (prefers-reduced-motion: reduce) {
          .blob { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
