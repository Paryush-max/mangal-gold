"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const items = [
  { id: 1, title: "Bridal Necklace Set", category: "Necklaces", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80", tall: true },
  { id: 2, title: "Kundan Bangles", category: "Bangles", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80", tall: false },
  { id: 3, title: "Temple Earrings", category: "Earrings", img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80", tall: false },
  { id: 4, title: "Gold Mangalsutra", category: "Mangalsutra", img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80", tall: false },
  { id: 5, title: "Diamond Ring", category: "Rings", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80", tall: true },
  { id: 6, title: "Antique Necklace", category: "Necklaces", img: "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&q=80", tall: false },
];

const categories = ["All", "Necklaces", "Bangles", "Earrings", "Mangalsutra", "Rings"];

function Card({ item, index }: { item: typeof items[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: "relative", overflow: "hidden", cursor: "none", gridRow: item.tall ? "span 2" : "span 1", background: "var(--cream-2)" }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Image
          src={item.img} alt={item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{
            objectFit: "cover",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1)",
            filter: hovered ? "brightness(0.42)" : "brightness(0.75)",
          }}
        />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(44,26,14,0.8) 0%, transparent 55%)", zIndex: 1 }} />
      <div style={{ position: "absolute", inset: 6, border: "1px solid rgba(212,168,67,0.4)", zIndex: 2, opacity: hovered ? 1 : 0, transition: "opacity 0.3s", pointerEvents: "none" }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px", zIndex: 3,
        transform: hovered ? "translateY(0)" : "translateY(8px)",
        opacity: hovered ? 1 : 0.7,
        transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.3s",
      }}>
        <p className="section-label" style={{ fontSize: 8, marginBottom: 3, color: "#d4a843" }}>{item.category}</p>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(15px,2vw,19px)", color: "rgba(249,240,225,0.95)", fontWeight: 400 }}>{item.title}</h3>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <section id="gallery" style={{ padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)", background: "var(--cream)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <motion.div ref={ref} style={{ textAlign: "center", marginBottom: 48 }}>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="section-label" style={{ marginBottom: 12 }}>Our Collection</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px,5vw,60px)", fontWeight: 400, color: "var(--brown-dark)", marginBottom: 16 }}
          >
            Crafted with <em className="gold-shimmer" style={{ fontStyle: "italic" }}>Devotion</em>
          </motion.h2>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <div style={{ height: 1, width: 64, background: "linear-gradient(to right, transparent, var(--gold-dim))" }} />
            <div className="deco-diamond" />
            <div style={{ height: 1, width: 64, background: "linear-gradient(to left, transparent, var(--gold-dim))" }} />
          </div>
        </motion.div>

        {/* Filter */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 36 }}>
          {categories.map((c) => (
            <button key={c} onClick={() => setActive(c)} style={{
              fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase",
              padding: "8px 18px",
              background: active === c ? "var(--brown-dark)" : "transparent",
              color: active === c ? "var(--gold-pale)" : "var(--text-mid)",
              border: active === c ? "none" : "1px solid rgba(184,134,42,0.3)",
              cursor: "none", fontWeight: active === c ? 600 : 400, transition: "all 0.3s",
            }}
              onMouseEnter={(e) => { if (active !== c) { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; } }}
              onMouseLeave={(e) => { if (active !== c) { e.currentTarget.style.borderColor = "rgba(184,134,42,0.3)"; e.currentTarget.style.color = "var(--text-mid)"; } }}
            >{c}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gridAutoRows: "clamp(180px,22vw,240px)", gap: 10 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => <Card key={item.id} item={item} index={i} />)}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}