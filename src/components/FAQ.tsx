"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Is the jewellery at Mangal Gold BIS Hallmarked?", a: "Yes, every gold jewellery piece carries a BIS Hallmark certification — guaranteed by the Indian government, verifying the exact purity of the metal." },
  { q: "Do you offer custom jewellery design services?", a: "Absolutely. Share a reference image or describe your idea and we will craft a unique piece tailored to your vision, occasion, and budget." },
  { q: "What gold purities do you carry?", a: "We stock 24K (99.9%), 22K (91.6%), and 18K (75%) gold. Our staff will guide you to the right choice based on your purpose and preference." },
  { q: "How are prices calculated at your shop?", a: "Prices are based on the daily MCX gold market rate plus making charges. The rate card is updated every morning and displayed openly at the counter." },
  { q: "Do you offer buyback on old gold?", a: "Yes. We offer fair, transparent buyback rates on your old gold jewellery. Bring any piece for an on-the-spot, no-obligation assessment." },
  { q: "What payment methods are accepted?", a: "We accept cash, all major UPI apps, debit and credit cards, and bank transfers. EMI options are available on select purchases." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="faq" style={{ padding: "clamp(60px,8vw,110px) clamp(20px,5vw,48px)", background: "var(--cream-2)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <motion.div ref={ref} style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="section-label" style={{ marginBottom: 12 }}>Questions</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px,5vw,56px)", fontWeight: 400, color: "var(--brown-dark)" }}
          >
            Frequently <em className="gold-shimmer" style={{ fontStyle: "italic" }}>Asked</em>
          </motion.h2>
        </motion.div>

        <div>
          {faqs.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{ borderBottom: "1px solid rgba(184,134,42,0.15)" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, padding: "22px 0", background: "none", border: "none", cursor: "none", textAlign: "left" }}
              >
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(16px,2vw,19px)", fontWeight: 400, color: open === i ? "var(--gold)" : "var(--brown-mid)", lineHeight: 1.4, transition: "color 0.3s" }}>
                  {f.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ flexShrink: 0, width: 24, height: 24, border: "1px solid rgba(184,134,42,0.35)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)", marginTop: 3 }}
                >
                  <Plus size={12} strokeWidth={1.5} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div key="ans"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <p style={{
                      fontFamily: "'Raleway', sans-serif", fontSize: 14,
                      color: "var(--text-mid)", lineHeight: 1.9, fontWeight: 300,
                      paddingBottom: 22, paddingRight: 40,
                      borderLeft: "2px solid var(--gold-bright)", paddingLeft: 16,
                    }}>
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}