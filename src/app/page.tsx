"use client";
import { useState, useEffect } from "react";
import Intro from "@/components/Intro";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import GoldRates from "@/components/GoldRates";
import WhyUs from "@/components/WhyUs";
import OurStory from "@/components/OurStory";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const [ready, setReady] = useState<boolean | null>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("mg_intro_done");
    if (seen === "1") {
      setReady(true);
    } else {
      setReady(false);
    }
  }, []);

  const handleDone = () => {
    sessionStorage.setItem("mg_intro_done", "1");
    setReady(true);
  };

  // Wait until sessionStorage is checked before rendering anything
  if (ready === null) return null;

  return (
    <>
      {ready === false && <Intro onDone={handleDone} />}

      <main
        className="grain"
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 0.5s ease",
          pointerEvents: ready ? "auto" : "none",
          visibility: ready ? "visible" : "hidden",
        }}
      >
        <Cursor />
        <Navbar />
        <Hero />
        <Gallery />
        <GoldRates />
        <WhyUs />
        <OurStory />
        <Contact />
        <FAQ />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
}