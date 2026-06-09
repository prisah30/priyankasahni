import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
  dim: "#2a2520",
  dark2: "#111009",
};

const SERIF = "'Cormorant Garamond', serif";

const inView = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
  transition: { duration: 0.95, ease: "easeOut" },
};

const BEATS = [
  {
    label: null, detail: null,
    transform: "scale(1.05) translateY(0%)",
    hold: 1800,
    transition: "transform 3.5s ease-in-out",
  },
  {
    label: "Roots",
    detail: "Family. Genes. Gratitude for where I come from.",
    transform: "scale(1.12) translateY(-4%)",
    hold: 3800,
    transition: "transform 3.5s ease-in-out",
    annotationPos: { bottom: "30%", left: "50%", transform: "translateX(-50%)" },
  },
  {
    label: "The Double Helix",
    detail: "A career built at the bench — in the language of life itself.",
    transform: "scale(1.12) translateY(0%)",
    hold: 3800,
    transition: "transform 3.5s ease-in-out",
    annotationPos: { top: "38%", right: "8%" },
  },
  {
    label: "Branches",
    detail: "Growth. Curiosity. I thrive in what challenges me.",
    transform: "scale(1.12) translateY(4%)",
    hold: 3800,
    transition: "transform 3.5s ease-in-out",
    annotationPos: { top: "16%", left: "50%", transform: "translateX(-50%)" },
  },
];

function RawBreak({ text }: { text: string }) {
  return (
    <section
      style={{
        background: S.dark2,
        padding: "64px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderTop: `1px solid ${S.dim}`,
        borderBottom: `1px solid ${S.dim}`,
      }}
    >
      <motion.div {...inView} style={{ maxWidth: "680px", textAlign: "center" }}>
        <p
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(22px, 2.8vw, 40px)",
            lineHeight: 1.4,
            color: S.cream,
            letterSpacing: "0.01em",
          }}
        >
          {text}
        </p>
      </motion.div>
    </section>
  );
}

const navLinkStyle: React.CSSProperties = {
  color: "#d4cfc6",
  fontSize: "10px",
  letterSpacing: "0.28em",
  textTransform: "uppercase",
  textDecoration: "none",
  fontWeight: 400,
  transition: "color 0.3s",
  fontFamily: "'Inter', sans-serif",
  textShadow: "0 1px 8px rgba(0,0,0,0.8)",
};

export default function HomeV2() {
  const [scrolled, setScrolled] = useState(false);
  const [beatIdx, setBeatIdx] = useState(0);
  const [annVisible, setAnnVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;

    function runCycle(idx: number) {
      if (cancelled) return;
      setBeatIdx(idx);
      setAnnVisible(false);

      const beat = BEATS[idx];
      const annotationDelay = beat.label ? 1800 : 0;

      const annTimer = setTimeout(() => {
        if (!cancelled) setAnnVisible(true);
      }, annotationDelay);

      const holdTimer = setTimeout(() => {
        if (!cancelled) {
          clearTimeout(annTimer);
          setAnnVisible(false);
          setTimeout(() => {
            if (!cancelled) runCycle((idx + 1) % BEATS.length);
          }, 500);
        }
      }, beat.hold + (beat.label ? annotationDelay : 0));

      return () => {
        clearTimeout(annTimer);
        clearTimeout(holdTimer);
      };
    }

    runCycle(0);
    return () => { cancelled = true; };
  }, []);

  const beat = BEATS[beatIdx];
  const ann = beat.label ? beat : null;

  const hoverGold = (e: React.MouseEvent<HTMLAnchorElement>) =>
    (e.currentTarget.style.color = S.gold);
  const unhoverMuted = (e: React.MouseEvent<HTMLAnchorElement>) =>
    (e.currentTarget.style.color = S.muted);

  return (
    <div style={{ background: S.bg, minHeight: "100vh", overflowX: "hidden", fontFamily: "'Inter', sans-serif" }}>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "background 0.5s",
          background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? `1px solid ${S.dim}` : "1px solid transparent",
        }}
      >
        <Link href="/">
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.cream, fontWeight: 300, cursor: "pointer" }}>
            Priyanka Sahni
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <Link href="/publications" style={navLinkStyle} onMouseEnter={hoverGold} onMouseLeave={unhoverMuted}>
            Publications
          </Link>
          <Link href="/contact" style={navLinkStyle} onMouseEnter={hoverGold} onMouseLeave={unhoverMuted}>
            Contact
          </Link>
        </div>
      </nav>

      {/* ── HERO (v2 — DNA Tree) ── */}
      <section style={{ position: "relative", width: "100%", height: "100dvh", overflow: "hidden", background: S.bg }}>

        {/* Ken Burns image */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <img
            src="/dna-tree3.png"
            alt="Tree of Life"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center",
              filter: "grayscale(100%)",
              opacity: 0.55,
              transform: beat.transform,
              transition: beat.transition,
              transformOrigin: "center center",
              willChange: "transform",
            } as React.CSSProperties}
          />
        </div>

        {/* Gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.15) 35%, rgba(10,10,10,0.55) 65%, rgba(10,10,10,0.97) 100%)",
        }} />

        {/* Floating annotation */}
        {ann && (
          <div
            style={{
              position: "absolute",
              ...ann.annotationPos,
              pointerEvents: "none",
              opacity: annVisible ? 1 : 0,
              transition: "opacity 0.8s ease",
              textAlign: "center",
              maxWidth: "240px",
              zIndex: 10,
            }}
          >
            <p style={{
              fontSize: "9px", letterSpacing: "0.38em",
              textTransform: "uppercase", color: S.gold,
              margin: "0 0 8px", fontWeight: 700,
              textShadow: "0 0 8px #000, 0 0 16px #000, 0 2px 4px #000",
            }}>
              {ann.label}
            </p>
            <div style={{ width: "24px", height: "1px", background: S.gold, opacity: 0.8, margin: "0 auto 10px" }} />
            <p style={{
              fontFamily: SERIF, fontStyle: "italic", fontWeight: 400,
              fontSize: "15px", color: "#fff",
              margin: 0, lineHeight: 1.6,
              textShadow: "0 0 8px #000, 0 2px 12px #000, 0 0 24px #000",
            }}>
              {ann.detail}
            </p>
          </div>
        )}

        {/* Bottom hero content */}
        <div
          style={{
            position: "absolute",
            bottom: 0, left: 0, right: 0,
            padding: "0 40px 56px",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "28px",
            alignItems: "end",
            zIndex: 10,
          }}
        >
          <img
            src="/priyanka.jpg"
            alt="Priyanka Sahni"
            style={{
              width: "64px", height: "64px",
              borderRadius: "50%",
              objectFit: "cover", objectPosition: "center top",
              border: `1.5px solid ${S.gold}`,
              filter: "grayscale(15%)",
              flexShrink: 0,
            }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "end" }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1.6 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "6px" }}>
                Scientist · Founder · Builder
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: S.muted, fontWeight: 300, marginBottom: "12px" }}>
                Building at South Park Commons
              </p>
              <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(44px, 6vw, 88px)", lineHeight: 1.0, color: S.cream, margin: 0, letterSpacing: "-0.01em" }}>
                Priyanka<br />Sahni
              </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1.6 }} style={{ textAlign: "right" }}>
              <p style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 300, fontSize: "clamp(16px, 1.9vw, 27px)", lineHeight: 1.5, color: S.cream, marginBottom: "16px" }}>
                Deeply rooted.<br />
                Relentlessly growing.<br />
                Unbothered by the storm.
              </p>
              <div style={{ width: "40px", height: "1px", background: S.gold, marginLeft: "auto" }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 01 — THE JOURNEY ── */}
      <section
        style={{
          background: S.bg,
          minHeight: "60dvh",
          display: "flex",
          alignItems: "center",
          padding: "72px 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span aria-hidden style={{ position: "absolute", left: "-10px", top: "50%", transform: "translateY(-50%)", fontFamily: SERIF, fontSize: "clamp(160px, 22vw, 320px)", color: S.cream, opacity: 0.025, lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
          01
        </span>
        <div style={{ maxWidth: "800px", marginLeft: "auto" }}>
          <motion.div {...inView}>
            <p style={labelStyle}>The Journey</p>
            <h2 style={headingStyle}>
              India. United Kingdom.<br />United States.
            </h2>
            <p style={bodyStyle}>
              India gave me curiosity. The UK gave me rigour. The US gave me scale and the R&D labs
              where I spent years applying that foundation to drug and biotech pipelines.
              Each move meant rebuilding credibility from zero, walking into rooms where
              I was the only person who looked like me.
            </p>
          </motion.div>
        </div>
      </section>

      <RawBreak text="Being dismissed is not the same as being wrong." />

      {/* ── 02 — THE SCIENTIST ── */}
      <section style={{ background: S.bg, minHeight: "60dvh", display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
        <div style={{ flex: "1 1 360px", minHeight: "40vh", background: "#0f0d08", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "56px 40px", borderRight: `1px solid ${S.dim}` }}>
          <motion.div {...inView} style={{ textAlign: "center", maxWidth: "400px" }}>
            <p style={{ ...labelStyle, textAlign: "center" }}>Specialisations</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "32px" }}>
              {[
                "Preclinical R&D",
                "Assay Design & R&D Operations",
                "Immunology",
                "Product Formulation & Development",
                "Customer Acquisition & Sales",
                "Consumer Brand Building",
              ].map(area => (
                <div key={area} style={{ borderLeft: `2px solid ${S.gold}`, paddingLeft: "16px", textAlign: "left", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 300, color: S.cream, letterSpacing: "0.04em" }}>
                  {area}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div style={{ flex: "1 1 360px", padding: "56px 56px", display: "flex", alignItems: "center" }}>
          <motion.div {...inView} style={{ maxWidth: "520px" }}>
            <p style={labelStyle}>The Scientist</p>
            <h2 style={{ ...headingStyle, fontSize: "clamp(30px, 4vw, 66px)" }}>
              The body is always<br />communicating. My job<br />
              is to listen.
            </h2>
            <p style={bodyStyle}>
              Years in biotech and pharma R&D taught me one thing: the most important skill
              is not knowing, it is noticing. I noticed patterns in datasets before the models
              flagged them. I noticed what was missing from the clinical literature.
              I noticed that the questions being asked were almost never the right ones,
              especially when the patient was a woman.
            </p>
          </motion.div>
        </div>
      </section>

      <RawBreak text="The most important skill in science is not knowing. It is noticing." />

      {/* ── 03 — THE BRAND ── */}
      <section style={{ background: S.bg, minHeight: "60dvh", display: "flex", alignItems: "center", justifyContent: "center", padding: "72px 40px", position: "relative", overflow: "hidden" }}>
        <span aria-hidden style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", fontFamily: SERIF, fontSize: "clamp(200px, 35vw, 560px)", color: S.cream, opacity: 0.02, lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
          03
        </span>
        <motion.div {...inView} style={{ maxWidth: "760px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: "36px", height: "1px", background: S.gold, marginBottom: "32px" }} />
          <p style={{ ...labelStyle, textAlign: "center" }}>
            Co-Founder,{" "}
            <a href="https://www.instagram.com/rucanaturals" target="_blank" rel="noopener noreferrer" style={{ color: S.gold, textDecoration: "none", borderBottom: `1px solid ${S.dim}` }}>
              Ruca Naturals
            </a>
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(30px, 4vw, 66px)", textAlign: "center" }}>
            Science is only useful<br />if it reaches people.
          </h2>
          <p style={{ ...bodyStyle, textAlign: "center", maxWidth: "560px" }}>
            Co-founding Ruca Naturals in San Francisco taught me that molecular knowledge
            is worthless without trust. I had to translate barrier function and sebum
            regulation into something a person would actually put on their face.
            That translation skill — from lab bench to human being — is the thing I
            brought to Aura.
          </p>
        </motion.div>
      </section>

      <RawBreak text="You need surface area. Breadth is not dilution — it is how pattern recognition works." />

      {/* ── 04 — AURA ── */}
      <section style={{ background: S.bg, minHeight: "60dvh", display: "flex", alignItems: "center", justifyContent: "center", padding: "72px 40px", position: "relative", overflow: "hidden" }}>
        <span aria-hidden style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", fontFamily: SERIF, fontSize: "clamp(200px, 35vw, 560px)", color: S.cream, opacity: 0.02, lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
          04
        </span>
        <motion.div {...inView} style={{ maxWidth: "760px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: "36px", height: "1px", background: S.gold, marginBottom: "32px" }} />
          <p style={{ ...labelStyle, textAlign: "center" }}>Founder, Aura</p>
          <h2 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(28px, 4vw, 62px)", lineHeight: 1.15, color: S.cream, marginBottom: "36px", textAlign: "center" }}>
            I built Aura for the version of me who sat
            in a doctor's office for the seventh time
            and was told everything looked fine.
          </h2>
          <p style={{ ...bodyStyle, textAlign: "center", maxWidth: "560px", margin: "0 auto 52px" }}>
            I spent years building tools that helped pharmaceutical companies understand the body.
            Aura does the same thing for the woman herself. Her cycle, her hormones, her patterns,
            before anyone else tells her what they mean. The science is not new. The access is.
          </p>
          <a
            href="https://meetaura.in"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", padding: "15px 52px", border: `1px solid ${S.gold}`, color: S.gold, fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", textDecoration: "none", transition: "background 0.35s, color 0.35s", background: "transparent", marginBottom: "52px" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = S.gold; (e.currentTarget as HTMLAnchorElement).style.color = S.bg; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = S.gold; }}
          >
            Meet Aura
          </a>
          <div style={{ width: "36px", height: "1px", background: S.gold, margin: "0 auto 24px" }} />
          <p style={{ ...labelStyle, textAlign: "center", color: S.muted }}>
            Femtech / Currently Building
          </p>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0d0a08", padding: "36px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px", borderTop: `1px solid ${S.dim}` }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: S.dim, fontWeight: 300, margin: 0 }}>
          © 2026 Priyanka Sahni
        </p>
        <div style={{ display: "flex", gap: "32px" }}>
          <Link href="/publications" style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: S.muted, textDecoration: "none", fontWeight: 300 }}>
            Publications
          </Link>
          <Link href="/contact" style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: S.muted, textDecoration: "none", fontWeight: 300 }}>
            Contact
          </Link>
        </div>
      </footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "10px",
  letterSpacing: "0.35em",
  textTransform: "uppercase",
  color: "#8a8070",
  fontWeight: 400,
  marginBottom: "28px",
};

const headingStyle: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond', serif",
  fontWeight: 500,
  fontSize: "clamp(34px, 5vw, 80px)",
  lineHeight: 1.05,
  color: "#f0ebe0",
  marginBottom: "30px",
  letterSpacing: "-0.01em",
};

const bodyStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 300,
  fontSize: "15px",
  lineHeight: 1.9,
  color: "#f0ebe0",
};
