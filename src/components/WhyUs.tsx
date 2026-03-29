"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Award, Gem, Users, Scale, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "BIS Hallmarked",
    desc: "Every piece certified under Indian government standards. Purity you can verify at any time.",
  },
  {
    icon: Award,
    title: "Trusted Legacy",
    desc: "25+ years of craftsmanship and thousands of happy families served across generations.",
  },
  {
    icon: Gem,
    title: "Finest Sourcing",
    desc: "Handpicked gems and gold sourced only from certified, verified suppliers.",
  },
  {
    icon: Scale,
    title: "Transparent Pricing",
    desc: "No hidden charges ever. Daily rate card displayed openly at our counter.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    desc: "Our trained staff helps you find the perfect piece for every occasion and budget.",
  },
  {
    icon: Sparkles,
    title: "Custom Creations",
    desc: "Bring your dream design and we will craft it to perfection with traditional artistry.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      id="why-us"
      style={{
        padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)",
        background: "#fdf6ec",
      }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        {/* Header */}
        <motion.div ref={ref} style={{ marginBottom: 56 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 20,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                height: 1,
                background:
                  "linear-gradient(to right, transparent, rgba(184,134,42,0.3))",
              }}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-label"
            >
              Our Promise
            </motion.p>
            <div
              style={{
                height: 1,
                background:
                  "linear-gradient(to left, transparent, rgba(184,134,42,0.3))",
              }}
            />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px,5vw,56px)",
              fontWeight: 400,
              textAlign: "center",
              color: "#2c1a0e",
            }}
          >
            Why Choose{" "}
            <em className="gold-shimmer" style={{ fontStyle: "italic" }}>
              Mangal Gold
            </em>
          </motion.h2>
        </motion.div>

        {/* Grid — always 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
          className="why-grid"
        >
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: i * 0.08 }}
                style={{
                  background: "#f5ecd8",
                  padding: "clamp(24px,3vw,36px)",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "none",
                  border: "1px solid rgba(184,134,42,0.15)",
                  transition:
                    "background 0.3s, border-color 0.3s, box-shadow 0.3s, transform 0.3s",
                  boxShadow: "0 2px 10px rgba(44,26,14,0.05)",
                  height: "100%",
                  boxSizing: "border-box",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#fdf6ec";
                  e.currentTarget.style.borderColor = "rgba(184,134,42,0.4)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 32px rgba(44,26,14,0.1)";
                  const line =
                    e.currentTarget.querySelector<HTMLElement>(".wline");
                  if (line) line.style.width = "100%";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#f5ecd8";
                  e.currentTarget.style.borderColor = "rgba(184,134,42,0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 10px rgba(44,26,14,0.05)";
                  const line =
                    e.currentTarget.querySelector<HTMLElement>(".wline");
                  if (line) line.style.width = "0%";
                }}
              >
                {/* Gold reveal line on top */}
                <div
                  className="wline"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: 2,
                    width: "0%",
                    background:
                      "linear-gradient(to right, #8a6420, #d4a843)",
                    transition: "width 0.5s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />

                {/* Faint number */}
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 16,
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 44,
                    fontWeight: 700,
                    color: "rgba(184,134,42,0.07)",
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Icon box */}
                <div
                  style={{
                    display: "inline-flex",
                    padding: 11,
                    border: "1px solid rgba(184,134,42,0.28)",
                    color: "#b8862a",
                    marginBottom: 20,
                    background: "#fdf6ec",
                  }}
                >
                  <Icon size={20} strokeWidth={1.3} />
                </div>

                <h3
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(13px,1.4vw,15px)",
                    fontWeight: 600,
                    color: "#2c1a0e",
                    marginBottom: 10,
                    letterSpacing: "0.04em",
                  }}
                >
                  {r.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 13,
                    lineHeight: 1.85,
                    color: "#4a2c16",
                    fontWeight: 300,
                  }}
                >
                  {r.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Responsive grid styles */}
        <style>{`
          @media (max-width: 900px) {
            .why-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 560px) {
            .why-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}