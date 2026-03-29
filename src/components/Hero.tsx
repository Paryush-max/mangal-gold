"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1800&q=80";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 600,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Parallax background image */}
      <motion.div
        style={{
          y: bgY,
          position: "absolute",
          inset: "-15% 0",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${HERO_IMAGE}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.28) saturate(0.6)",
          }}
        />
        {/* Main dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(44,26,14,0.75) 0%, rgba(44,26,14,0.1) 45%, rgba(44,26,14,0.88) 100%)",
          }}
        />
        {/* Side vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(44,26,14,0.65) 0%, transparent 50%, rgba(44,26,14,0.65) 100%)",
          }}
        />
        {/* Subtle gold glow at center */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(184,134,42,0.08) 0%, transparent 65%)",
          }}
        />
      </motion.div>

      {/* Always-visible top gradient so navbar text is readable */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 130,
          zIndex: 5,
          pointerEvents: "none",
          background:
            "linear-gradient(to bottom, rgba(44,26,14,0.65) 0%, transparent 100%)",
        }}
      />

      {/* Art Deco corner frames */}
      {[
        { top: 24, left: 24, d: "M0 40 L0 0 L40 0" },
        { top: 24, right: 24, d: "M0 0 L40 0 L40 40" },
        { bottom: 24, left: 24, d: "M0 0 L0 40 L40 40" },
        { bottom: 24, right: 24, d: "M0 40 L40 40 L40 0" },
      ].map((p, i) => (
        <svg
          key={i}
          width="40"
          height="40"
          viewBox="0 0 40 40"
          style={{
            position: "absolute",
            top: p.top,
            right: (p as { right?: number }).right,
            bottom: (p as { bottom?: number }).bottom,
            left: (p as { left?: number }).left,
            zIndex: 6,
            opacity: 0.5,
          }}
        >
          <path d={p.d} fill="none" stroke="#d4a843" strokeWidth="1.5" />
        </svg>
      ))}

      {/* Hero content */}
      <motion.div
        style={{
          opacity,
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "0 clamp(20px, 5vw, 40px)",
          maxWidth: 860,
          width: "100%",
        }}
      >
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              height: 1,
              width: 44,
              background:
                "linear-gradient(to right, transparent, rgba(212,168,67,0.6))",
            }}
          />
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 9,
              letterSpacing: "0.55em",
              color: "#d4a843",
              textTransform: "uppercase",
            }}
          >
            Fine Jewellery House
          </span>
          <div
            style={{
              height: 1,
              width: 44,
              background:
                "linear-gradient(to left, transparent, rgba(212,168,67,0.6))",
            }}
          />
        </motion.div>

        {/* MANGAL — slides up */}
        <div style={{ overflow: "hidden", marginBottom: 6 }}>
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(52px, 10vw, 120px)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "0.07em",
              display: "block",
            }}
            className="gold-shimmer"
          >
            MANGAL
          </motion.h1>
        </div>

        {/* Gold — slides up */}
        <div style={{ overflow: "hidden", marginBottom: 28 }}>
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(30px, 6vw, 76px)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1,
              color: "rgba(249,240,225,0.85)",
              letterSpacing: "0.08em",
              display: "block",
            }}
          >
            Gold
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(10px, 1.5vw, 12px)",
            letterSpacing: "0.3em",
            color: "rgba(249,240,225,0.4)",
            textTransform: "uppercase",
            marginBottom: 44,
          }}
        >
          Where Every Piece Carries a Legacy
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() =>
              document
                .getElementById("gallery")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(9px, 1.5vw, 11px)",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              padding: "clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)",
              background:
                "linear-gradient(135deg, #b8862a 0%, #d4a843 50%, #b8862a 100%)",
              backgroundSize: "200% auto",
              color: "#1e0f06",
              border: "none",
              cursor: "none",
              fontWeight: 700,
              transition: "background-position 0.5s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundPosition = "right center";
              e.currentTarget.style.boxShadow =
                "0 8px 28px rgba(212,168,67,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundPosition = "left center";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Explore Collection
          </button>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(9px, 1.5vw, 11px)",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              padding: "clamp(14px, 2vw, 18px) clamp(28px, 4vw, 44px)",
              background: "transparent",
              color: "rgba(249,240,225,0.75)",
              border: "1px solid rgba(212,168,67,0.45)",
              cursor: "none",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#d4a843";
              e.currentTarget.style.color = "#d4a843";
              e.currentTarget.style.background = "rgba(212,168,67,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(212,168,67,0.45)";
              e.currentTarget.style.color = "rgba(249,240,225,0.75)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Visit Showroom
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 7,
        }}
      >
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 8,
            letterSpacing: "0.5em",
            color: "rgba(212,168,67,0.5)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 36,
            background: "linear-gradient(to bottom, #d4a843, transparent)",
            animation: "pulse-dot 2s ease-in-out infinite",
          }}
        />
      </motion.div>
    </section>
  );
}