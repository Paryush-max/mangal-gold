"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

type Rates = {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
  goldChange: number;
  gold22kChange: number;
  gold18kChange: number;
  silverChange: number;
  goldChangePct: number;
  silverChangePct: number;
  updated: string | null;
};

type Card = {
  label: string;
  price: number;
  change: number;
  changePct: number;
  purity: string;
  metal: "gold" | "silver";
};

export default function GoldRates() {
  const [rates, setRates] = useState<Rates | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/goldrates");
      if (!res.ok) throw new Error();
      const data: Rates = await res.json();
      setRates(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, [load]);

  const formatTime = (iso: string | null) => {
    if (!iso) return "Estimated";
    return new Date(iso).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const cards: Card[] = rates
    ? [
        {
          label: "Gold 24K",
          price: rates.gold24k,
          change: rates.goldChange,
          changePct: rates.goldChangePct,
          purity: "99.9% Pure",
          metal: "gold",
        },
        {
          label: "Gold 22K",
          price: rates.gold22k,
          change: rates.gold22kChange,
          changePct: rates.goldChangePct,
          purity: "91.6% Pure",
          metal: "gold",
        },
        {
          label: "Gold 18K",
          price: rates.gold18k,
          change: rates.gold18kChange,
          changePct: rates.goldChangePct,
          purity: "75.0% Pure",
          metal: "gold",
        },
        {
          label: "Silver",
          price: rates.silver,
          change: rates.silverChange,
          changePct: rates.silverChangePct,
          purity: "999 Fine",
          metal: "silver",
        },
      ]
    : [];

  return (
    <section
      id="gold-rates"
      style={{
        padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)",
        background: "#f5ecd8",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "55%",
          height: 1,
          background:
            "linear-gradient(to right, transparent, rgba(184,134,42,0.4), transparent)",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div ref={ref} style={{ textAlign: "center", marginBottom: 48 }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label"
            style={{ marginBottom: 12 }}
          >
            Today&apos;s Market
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px,4.5vw,52px)",
              fontWeight: 400,
              color: "#2c1a0e",
              marginBottom: 16,
            }}
          >
            Live{" "}
            <span className="gold-shimmer">Gold & Silver</span> Rates
          </motion.h2>

          {/* Live indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: error ? "#dc2626" : "#16a34a",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: 11,
                letterSpacing: "0.2em",
                color: "#4a2c16",
              }}
            >
              {error
                ? "Using estimated rates"
                : rates
                ? `Live · Updated ${formatTime(rates.updated)}`
                : "Fetching rates..."}
            </span>
            <button
              onClick={load}
              style={{
                background: "none",
                border: "none",
                cursor: "none",
                color: "#b8862a",
                display: "flex",
                alignItems: "center",
              }}
              title="Refresh"
            >
              <RefreshCw
                size={13}
                style={{
                  animation: loading ? "spin 1s linear infinite" : "none",
                }}
              />
            </button>
          </div>
        </motion.div>

        {/* Skeleton */}
        {!rates && !error && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,220px), 1fr))",
              gap: 14,
            }}
          >
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                style={{
                  background: "#fdf6ec",
                  border: "1px solid rgba(184,134,42,0.1)",
                  height: 180,
                  animation: "pulse-dot 1.5s ease-in-out infinite",
                }}
              />
            ))}
          </div>
        )}

        {/* Rate cards */}
        {cards.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%,220px), 1fr))",
              gap: 14,
            }}
          >
            {cards.map((r, i) => {
              const up = r.change >= 0;
              return (
                <motion.div
                  key={r.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{
                    background: "#fdf6ec",
                    border: "1px solid rgba(184,134,42,0.2)",
                    padding: "clamp(20px,3vw,28px)",
                    position: "relative",
                    overflow: "hidden",
                    cursor: "none",
                    transition:
                      "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
                    boxShadow: "0 2px 12px rgba(44,26,14,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#b8862a";
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(44,26,14,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(184,134,42,0.2)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 12px rgba(44,26,14,0.06)";
                  }}
                >
                  {/* Top color bar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background:
                        r.metal === "gold"
                          ? "linear-gradient(to right, #8a6420, #d4a843, #8a6420)"
                          : "linear-gradient(to right, #6b7f8a, #9ab0bc, #6b7f8a)",
                    }}
                  />

                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <p
                        className="section-label"
                        style={{
                          fontSize: 9,
                          marginBottom: 3,
                          color:
                            r.metal === "gold" ? "#b8862a" : "#6b7f8a",
                        }}
                      >
                        {r.label}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Raleway', sans-serif",
                          fontSize: 10,
                          color: "#8a6420",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {r.purity}
                      </p>
                    </div>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background:
                          r.metal === "gold"
                            ? "linear-gradient(135deg, #8a6420, #d4a843)"
                            : "linear-gradient(135deg, #6b7f8a, #9ab0bc)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 700,
                        color: "white",
                        fontFamily: "'Cinzel', serif",
                      }}
                    >
                      {r.metal === "gold" ? "Au" : "Ag"}
                    </div>
                  </div>

                  {/* Price */}
                  <div style={{ marginBottom: 14 }}>
                    <span
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(24px,3vw,32px)",
                        fontWeight: 700,
                        color: "#2c1a0e",
                      }}
                    >
                      ₹
                      {r.price.toLocaleString("en-IN", {
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Raleway', sans-serif",
                        fontSize: 10,
                        color: "#8a6420",
                        marginLeft: 5,
                      }}
                    >
                      / gram
                    </span>
                  </div>

                  {/* Change row — amount + percentage */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    {/* Amount change */}
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "4px 9px",
                        background: up
                          ? "rgba(22,163,74,0.08)"
                          : "rgba(220,38,38,0.08)",
                        border: `1px solid ${
                          up
                            ? "rgba(22,163,74,0.2)"
                            : "rgba(220,38,38,0.2)"
                        }`,
                      }}
                    >
                      {up ? (
                        <TrendingUp size={11} color="#16a34a" />
                      ) : (
                        <TrendingDown size={11} color="#dc2626" />
                      )}
                      <span
                        style={{
                          fontFamily: "'Raleway', sans-serif",
                          fontSize: 11,
                          color: up ? "#16a34a" : "#dc2626",
                          fontWeight: 500,
                        }}
                      >
                        {up ? "+" : ""}
                        {r.change.toFixed(0)} today
                      </span>
                    </div>

                    {/* Percentage change */}
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "4px 9px",
                        background: up
                          ? "rgba(22,163,74,0.06)"
                          : "rgba(220,38,38,0.06)",
                        border: `1px solid ${
                          up
                            ? "rgba(22,163,74,0.15)"
                            : "rgba(220,38,38,0.15)"
                        }`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Raleway', sans-serif",
                          fontSize: 11,
                          color: up ? "#16a34a" : "#dc2626",
                          fontWeight: 500,
                        }}
                      >
                        {up ? "+" : ""}
                        {r.changePct.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: 13,
                color: "#4a2c16",
              }}
            >
              Could not fetch live rates.{" "}
              <button
                onClick={load}
                style={{
                  color: "#b8862a",
                  background: "none",
                  border: "none",
                  cursor: "none",
                  textDecoration: "underline",
                  fontFamily: "inherit",
                  fontSize: "inherit",
                }}
              >
                Try again
              </button>
            </p>
          </div>
        )}

        <p
          style={{
            textAlign: "center",
            fontFamily: "'Cinzel', serif",
            fontSize: 9,
            letterSpacing: "0.35em",
            color: "rgba(184,134,42,0.4)",
            textTransform: "uppercase",
            marginTop: 24,
          }}
        >
          Rates based on international spot price · Final price includes GST,
          making charges & import duty · Visit store for exact pricing
        </p>
      </div>
    </section>
  );
}