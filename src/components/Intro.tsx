"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Phase = "spin" | "grow" | "blast" | "done";

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("spin");
  const calledDone = useRef(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("grow"), 1000);
    const t2 = setTimeout(() => setPhase("blast"), 1600);
    const t3 = setTimeout(() => {
      setPhase("done");
      if (!calledDone.current) {
        calledDone.current = true;
        onDone();
      }
    }, 2100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <motion.div
      key="intro-overlay"
      animate={{ opacity: phase === "blast" ? 0 : 1 }}
      transition={{
        opacity: {
          duration: 0.5,
          delay: phase === "blast" ? 0.3 : 0,
          ease: "easeOut",
        },
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#2c1a0e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 20,
        overflow: "hidden",
      }}
    >
      {/* Gold blast circle */}
      <AnimatePresence>
        {phase === "blast" && (
          <motion.div
            key="blast-ring"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 40, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "#d4a843",
              zIndex: 1,
              transformOrigin: "center",
            }}
          />
        )}
      </AnimatePresence>

      {/* Logo mark */}
      <motion.div
        animate={
          phase === "spin"
            ? { rotate: 360, scale: 1 }
            : phase === "grow"
            ? { rotate: 720, scale: 2.5 }
            : { rotate: 900, scale: 0, opacity: 0 }
        }
        transition={
          phase === "spin"
            ? {
                rotate: { duration: 1, ease: "easeInOut" },
                scale: { duration: 0.4 },
              }
            : phase === "grow"
            ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.3, ease: "easeIn" }
        }
        style={{ position: "relative", zIndex: 2 }}
      >
        {/* Burst particles */}
        {phase === "blast" &&
          Array.from({ length: 10 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos((i * Math.PI * 2) / 10) * 160,
                y: Math.sin((i * Math.PI * 2) / 10) * 160,
                opacity: 0,
                scale: 0,
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: i % 2 === 0 ? 10 : 6,
                height: i % 2 === 0 ? 10 : 6,
                borderRadius: i % 3 === 0 ? "50%" : 0,
                background: i % 2 === 0 ? "#d4a843" : "#f9f0e1",
                transform: "translate(-50%,-50%)",
                zIndex: 3,
              }}
            />
          ))}

        {/* SVG logo */}
        <svg width="72" height="72" viewBox="0 0 80 80" fill="none">
          <polygon
            points="40,6 74,64 6,64"
            fill="none"
            stroke="#d4a843"
            strokeWidth="2"
          />
          <polygon
            points="40,22 62,64 18,64"
            fill="none"
            stroke="rgba(212,168,67,0.35)"
            strokeWidth="1"
          />
          <polygon points="40,38 47,50 40,56 33,50" fill="#d4a843" />
          <circle cx="40" cy="6" r="3" fill="#d4a843" />
        </svg>
      </motion.div>

      {/* Brand name */}
      <motion.div
        animate={{
          opacity: phase === "spin" ? 1 : 0,
          y: phase === "spin" ? 0 : 8,
        }}
        transition={{ duration: 0.3 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.45em",
            color: "#d4a843",
            textTransform: "uppercase",
          }}
        >
          Mangal Gold
        </span>
        <span
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: 9,
            letterSpacing: "0.55em",
            color: "rgba(212,168,67,0.45)",
            textTransform: "uppercase",
          }}
        >
          Fine Jewellery
        </span>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        animate={{ opacity: phase === "spin" ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          width: 100,
          height: 1,
          background: "rgba(212,168,67,0.15)",
          position: "relative",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 0.9, ease: "easeInOut", delay: 0.1 }}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, transparent, #d4a843, transparent)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}