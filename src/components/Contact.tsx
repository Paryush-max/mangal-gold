"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Navigation } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const mapsEmbed =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.403656399107!2d73.17072607374206!3d19.264804646021034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7976e6760095f%3A0x2e8341b471a4e2d!2sMangal%20Gold!5e0!3m2!1sen!2sin!4v1774186159782!5m2!1sen!2sin";
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Mangal+Gold+Ambivli+Kalyan+Maharashtra";
  const instagram = "https://www.instagram.com/mangalgold";
  const address =
    "Shop No. 1, Chandrahas Patel Building, Mohane Road, Ambivli, Kalyan, Maharashtra 421102";

  return (
    <section
      id="contact"
      style={{
        padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)",
        background: "#2c1a0e",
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
            "linear-gradient(to right, transparent, rgba(212,168,67,0.4), transparent)",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <motion.div ref={ref} style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label"
            style={{ marginBottom: 12, color: "#d4a843" }}
          >
            Find Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px,5vw,56px)",
              fontWeight: 400,
              color: "#f9f0e1",
            }}
          >
            Come Visit Our{" "}
            <em className="gold-shimmer" style={{ fontStyle: "italic" }}>
              Showroom
            </em>
          </motion.h2>
        </motion.div>

        {/* Two column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: 16,
            alignItems: "start",
          }}
        >

          {/* LEFT COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                padding: "20px 22px",
                background: "rgba(249,240,225,0.05)",
                border: "1px solid rgba(212,168,67,0.15)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  border: "1px solid rgba(212,168,67,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#d4a843",
                  flexShrink: 0,
                }}
              >
                <Phone size={16} strokeWidth={1.2} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 8,
                    letterSpacing: "0.4em",
                    color: "rgba(212,168,67,0.6)",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  Call Us
                </p>
                <a
                  href="tel:+919619166722"
                  style={{
                    display: "block",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 15,
                    color: "rgba(249,240,225,0.7)",
                    fontWeight: 300,
                    textDecoration: "none",
                    cursor: "none",
                    marginBottom: 4,
                  }}
                >
                  +91 96191 66722
                </a>
                <a
                  href="tel:+917666648485"
                  style={{
                    display: "block",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 15,
                    color: "rgba(249,240,225,0.7)",
                    fontWeight: 300,
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  +91 76666 48485
                </a>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                padding: "20px 22px",
                background: "rgba(249,240,225,0.05)",
                border: "1px solid rgba(212,168,67,0.15)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  border: "1px solid rgba(212,168,67,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#d4a843",
                  flexShrink: 0,
                }}
              >
                <Mail size={16} strokeWidth={1.2} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 8,
                    letterSpacing: "0.4em",
                    color: "rgba(212,168,67,0.6)",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  Email
                </p>
                <a
                  href="mailto:info@mangalgold.in"
                  style={{
                    display: "block",
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 14,
                    color: "rgba(249,240,225,0.7)",
                    fontWeight: 300,
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  info@mangalgold.in
                </a>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.16 }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                padding: "20px 22px",
                background: "rgba(249,240,225,0.05)",
                border: "1px solid rgba(212,168,67,0.15)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  border: "1px solid rgba(212,168,67,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#d4a843",
                  flexShrink: 0,
                }}
              >
                <MapPin size={16} strokeWidth={1.2} />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 8,
                    letterSpacing: "0.4em",
                    color: "rgba(212,168,67,0.6)",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  Address
                </p>
                <p
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 13,
                    color: "rgba(249,240,225,0.65)",
                    fontWeight: 300,
                    lineHeight: 1.7,
                  }}
                >
                  {address}
                </p>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              style={{
                padding: "22px",
                background: "rgba(249,240,225,0.05)",
                border: "1px solid rgba(212,168,67,0.15)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    border: "1px solid rgba(212,168,67,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#d4a843",
                    flexShrink: 0,
                  }}
                >
                  <Clock size={16} strokeWidth={1.2} />
                </div>
                <p
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 8,
                    letterSpacing: "0.4em",
                    color: "rgba(212,168,67,0.6)",
                    textTransform: "uppercase",
                  }}
                >
                  Working Hours
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "9px 0",
                  borderBottom: "1px solid rgba(212,168,67,0.08)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 13,
                    color: "rgba(249,240,225,0.45)",
                    fontWeight: 300,
                  }}
                >
                  Monday
                </span>
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 11,
                    color: "#ef4444",
                  }}
                >
                  Closed
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "9px 0",
                  borderBottom: "1px solid rgba(212,168,67,0.08)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: 13,
                    color: "rgba(249,240,225,0.45)",
                    fontWeight: 300,
                  }}
                >
                  Tuesday – Sunday
                </span>
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 11,
                    color: "#d4a843",
                  }}
                >
                  10:30 AM – 10:00 PM
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            {/* Google Map */}
            <div
              style={{
                border: "1px solid rgba(212,168,67,0.2)",
                overflow: "hidden",
                lineHeight: 0,
              }}
            >
              <iframe
                src={mapsEmbed}
                width="100%"
                height="260"
                style={{
                  border: 0,
                  display: "block",
                  filter: "sepia(20%) contrast(95%)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* CTA Card */}
            <div
              style={{
                background: "rgba(249,240,225,0.04)",
                border: "1px solid rgba(212,168,67,0.2)",
                padding: "clamp(24px,4vw,36px)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  border: "1px solid rgba(22,163,74,0.3)",
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22c55e",
                    animation: "pulse-dot 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 8,
                    letterSpacing: "0.35em",
                    color: "rgba(34,197,94,0.8)",
                    textTransform: "uppercase",
                  }}
                >
                  Open Today
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(22px,3vw,32px)",
                  fontWeight: 400,
                  color: "#f9f0e1",
                  marginBottom: 24,
                }}
              >
                Visit the{" "}
                <em className="gold-shimmer" style={{ fontStyle: "italic" }}>
                  Showroom
                </em>
              </h3>

              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    padding: "16px 24px",
                    background:
                      "linear-gradient(135deg, #b8862a 0%, #d4a843 50%, #b8862a 100%)",
                    color: "#1e0f06",
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(10px,1.5vw,12px)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  <Navigation size={15} />
                  Get Directions
                </a>

                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    padding: "14px 24px",
                    background: "transparent",
                    border: "1px solid rgba(212,168,67,0.25)",
                    color: "rgba(249,240,225,0.65)",
                    fontFamily: "'Cinzel', serif",
                    fontSize: "clamp(10px,1.5vw,12px)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    cursor: "none",
                  }}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  Follow on Instagram
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}