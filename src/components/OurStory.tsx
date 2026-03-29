"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const STORY_IMAGE = "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80";

export default function OurStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="our-story" style={{ padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)", background: "var(--cream)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
          gap: "clamp(36px,5vw,80px)",
          alignItems: "center",
        }}>

          {/* Image side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative" }}
          >
            {/* Offset border frame */}
            <div style={{
              position: "absolute", top: 16, left: 16, right: -16, bottom: -16,
              border: "1px solid rgba(184,134,42,0.3)",
              zIndex: 0,
            }} />
            <div style={{ position: "relative", zIndex: 1, aspectRatio: "4/5", overflow: "hidden" }}>
              <Image
                src={STORY_IMAGE}
                alt="Mangal Gold showroom"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", filter: "saturate(0.85)" }}
              />
              {/* Warm tint */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(44,26,14,0.15)" }} />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                position: "absolute", bottom: 32, right: -20, zIndex: 2,
                background: "var(--brown-dark)",
                border: "1px solid rgba(212,168,67,0.3)",
                padding: "18px 22px",
                textAlign: "center",
                minWidth: 110,
              }}
            >
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: "#d4a843", lineHeight: 1 }}>25+</p>
              <p style={{ fontFamily: "'Cinzel', serif", fontSize: 8, letterSpacing: "0.3em", color: "rgba(249,240,225,0.5)", textTransform: "uppercase", marginTop: 4 }}>Years of Trust</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label" style={{ marginBottom: 14 }}>Our Story</p>

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px,4.5vw,52px)",
              fontWeight: 400,
              color: "var(--brown-dark)",
              lineHeight: 1.2,
              marginBottom: 24,
            }}>
              A Legacy Built on{" "}
              <em className="gold-shimmer" style={{ fontStyle: "italic" }}>Trust & Craft</em>
            </h2>

            <div style={{ width: 48, height: 2, background: "linear-gradient(to right, var(--gold-dim), var(--gold-bright))", marginBottom: 28 }} />

            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, lineHeight: 1.95, color: "var(--text-mid)", fontWeight: 300, marginBottom: 20 }}>
              Mangal Gold was founded with a single promise — that every family deserves jewellery they can trust. What started as a small corner shop in Kalyan has grown into one of the most trusted names in fine jewellery across Maharashtra.
            </p>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, lineHeight: 1.95, color: "var(--text-mid)", fontWeight: 300, marginBottom: 36 }}>
              For over 25 years, we have handcrafted pieces that mark life&apos;s most precious moments — weddings, first birthdays, anniversaries, and everything in between. Every piece that leaves our showroom carries the weight of that tradition.
            </p>

            {/* Mini stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, borderTop: "1px solid rgba(184,134,42,0.2)", paddingTop: 28 }}>
              {[
                { num: "25+", label: "Years" },
                { num: "10K+", label: "Families" },
                { num: "500+", label: "Designs" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px,3vw,32px)", fontWeight: 700, color: "var(--gold)" }}>{s.num}</p>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: 9, letterSpacing: "0.3em", color: "var(--text-light)", textTransform: "uppercase", marginTop: 4 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}