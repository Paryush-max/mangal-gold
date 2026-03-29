export default function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "var(--brown-dark)", borderTop: "1px solid rgba(212,168,67,0.15)", padding: "40px clamp(20px,5vw,48px) 28px" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ height: 1, width: 48, background: "linear-gradient(to right, transparent, rgba(212,168,67,0.4))" }} />
            <div style={{ width: 4, height: 4, background: "#d4a843", transform: "rotate(45deg)" }} />
            <div style={{ height: 1, width: 48, background: "linear-gradient(to left, transparent, rgba(212,168,67,0.4))" }} />
          </div>
          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(18px,3vw,24px)", fontWeight: 700, letterSpacing: "0.2em", color: "#d4a843" }}>MANGAL GOLD</h3>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, letterSpacing: "0.4em", color: "rgba(249,240,225,0.25)", textTransform: "uppercase" }}>Fine Jewellery · Kalyan · Maharashtra</p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "clamp(16px,3vw,28px)", flexWrap: "wrap", marginBottom: 28 }}>
          {[["Collection", "gallery"], ["Gold Rates", "gold-rates"], ["Why Us", "why-us"], ["Contact", "contact"], ["FAQ", "faq"]].map(([l, id]) => (
            <button key={id} onClick={() => scrollTo(id)}
              style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(249,240,225,0.3)", background: "none", border: "none", cursor: "none", transition: "color 0.3s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#d4a843")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(249,240,225,0.3)")}
            >{l}</button>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(212,168,67,0.08)", paddingTop: 20, textAlign: "center" }}>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: "rgba(249,240,225,0.18)", letterSpacing: "0.08em" }}>
            © {new Date().getFullYear()} Mangal Gold. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}