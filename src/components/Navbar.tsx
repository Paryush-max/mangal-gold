"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Collection", id: "gallery" },
  { label: "Gold Rates", id: "gold-rates" },
  { label: "Why Us", id: "why-us" },
  { label: "Contact", id: "contact" },
  { label: "FAQ", id: "faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // When scrolled — dark text on cream bg
  // When on hero — gold text on transparent bg (fully visible)
  const logoColor = scrolled ? "#2c1a0e" : "#d4a843";
  const subColor = scrolled ? "#b8862a" : "rgba(212,168,67,0.75)";
  const linkColor = scrolled ? "#4a2c16" : "#d4a843";
  const linkHover = "#b8862a";
  const navBg = scrolled ? "rgba(253,246,236,0.96)" : "transparent";
  const navBorder = scrolled ? "1px solid rgba(184,134,42,0.2)" : "none";

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: navBg,
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: navBorder,
          transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div
          style={{
            maxWidth: 1300,
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 48px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: scrolled ? 64 : 80,
            transition: "height 0.4s",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              background: "none",
              border: "none",
              cursor: "none",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              padding: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(16px, 3vw, 22px)",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: logoColor,
                lineHeight: 1,
                transition: "color 0.5s",
              }}
            >
              MANGAL
            </span>
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: 8,
                letterSpacing: "0.5em",
                color: subColor,
                textTransform: "uppercase",
                transition: "color 0.5s",
              }}
            >
              Gold & Jewellery
            </span>
          </button>

          {/* Desktop links */}
          <ul
            style={{
              display: "flex",
              gap: "clamp(20px, 3vw, 40px)",
              listStyle: "none",
              alignItems: "center",
              margin: 0,
              padding: 0,
            }}
            className="hidden md:flex"
          >
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollTo(l.id)}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: linkColor,
                    background: "none",
                    border: "none",
                    cursor: "none",
                    position: "relative",
                    paddingBottom: 3,
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = linkHover)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = linkColor)
                  }
                >
                  {l.label}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "#b8862a",
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 0.3s",
                    }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Visit Us CTA */}
          <button
            onClick={() => scrollTo("contact")}
            className="hidden md:block"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              padding: "10px 22px",
              background: scrolled ? "#2c1a0e" : "rgba(212,168,67,0.15)",
              color: scrolled ? "#f9f0e1" : "#d4a843",
              border: scrolled ? "none" : "1px solid rgba(212,168,67,0.5)",
              cursor: "none",
              transition: "background 0.3s, box-shadow 0.3s, color 0.3s, border 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#6b1f2a";
              e.currentTarget.style.color = "#f9f0e1";
              e.currentTarget.style.border = "none";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(107,31,42,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = scrolled
                ? "#2c1a0e"
                : "rgba(212,168,67,0.15)";
              e.currentTarget.style.color = scrolled ? "#f9f0e1" : "#d4a843";
              e.currentTarget.style.border = scrolled
                ? "none"
                : "1px solid rgba(212,168,67,0.5)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Visit Us
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: scrolled ? "#2c1a0e" : "#d4a843",
              padding: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "color 0.5s",
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              top: 64,
              left: 0,
              right: 0,
              zIndex: 99,
              background: "rgba(253,246,236,0.98)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid rgba(184,134,42,0.2)",
              padding: "20px clamp(20px,5vw,40px) 28px",
            }}
          >
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 0,
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => scrollTo(l.id)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      fontFamily: "'Cinzel', serif",
                      fontSize: 14,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#4a2c16",
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(184,134,42,0.1)",
                      cursor: "pointer",
                      padding: "14px 0",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#b8862a")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#4a2c16")
                    }
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}

              <motion.li
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.05 }}
                style={{ paddingTop: 16 }}
              >
                <button
                  onClick={() => scrollTo("contact")}
                  style={{
                    width: "100%",
                    fontFamily: "'Cinzel', serif",
                    fontSize: 12,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    padding: "13px 0",
                    background: "#2c1a0e",
                    color: "#f9f0e1",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Visit Us
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}