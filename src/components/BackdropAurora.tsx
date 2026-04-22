"use client";

export default function BackdropAurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      <div
        className="absolute inset-0 opacity-70 dark:opacity-50"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, #7c3aed, #38bdf8, #22d3ee, #a78bfa, #f472b6, #7c3aed)",
          filter: "blur(80px) saturate(1.2)",
          animation: "aurora-spin 28s linear infinite",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(56,189,248,0.5), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(167,139,250,0.5), transparent 60%)",
          filter: "blur(60px)",
          animation: "aurora-drift 18s ease-in-out infinite alternate",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "var(--background)",
          opacity: 0.55,
        }}
      />
      <style>{`
        @keyframes aurora-spin {
          from { transform: rotate(0deg) scale(1.3); }
          to   { transform: rotate(360deg) scale(1.3); }
        }
        @keyframes aurora-drift {
          0%   { transform: translate(0, 0) scale(1); }
          50%  { transform: translate(4%, -3%) scale(1.1); }
          100% { transform: translate(-3%, 4%) scale(1.05); }
        }
      `}</style>
    </div>
  );
}
