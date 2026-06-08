import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
  dim: "#2a2520",
  dark2: "#111009",
};

const inView = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
  transition: { duration: 0.95, ease: "easeOut" },
};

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
            fontFamily: "'DM Serif Display', serif",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(20px, 2.6vw, 36px)",
            lineHeight: 1.45,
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

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: S.cream,
            fontWeight: 300,
          }}
        >
          Priyanka Sahni
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <a
            href="/paper"
            style={{
              color: S.muted,
              fontSize: "10px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              textDecoration: "none",
              fontWeight: 300,
              transition: "color 0.3s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = S.gold)}
            onMouseLeave={e => (e.currentTarget.style.color = S.muted)}
          >
            Paper Version
          </a>
          <a
            href="https://www.instagram.com/alilbitpri"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: S.muted,
              fontSize: "10px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              textDecoration: "none",
              fontWeight: 300,
              transition: "color 0.3s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = S.gold)}
            onMouseLeave={e => (e.currentTarget.style.color = S.muted)}
          >
            @alilbitpri
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100dvh",
          overflow: "hidden",
        }}
      >
        <img
          src="/lab-hero.png"
          alt="Laboratory"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.05) 0%, rgba(10,10,10,0.2) 35%, rgba(10,10,10,0.72) 65%, rgba(10,10,10,0.97) 100%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 40px 56px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "end",
          }}
        >
          {/* left: name + identity */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.6 }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: S.gold,
                fontWeight: 300,
                marginBottom: "12px",
              }}
            >
              Scientist, Founder, Builder
            </p>
            <h1
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontWeight: 400,
                fontSize: "clamp(38px, 5vw, 72px)",
                lineHeight: 1.1,
                color: S.cream,
                margin: 0,
              }}
            >
              Priyanka<br />Sahni
            </h1>
          </motion.div>

          {/* right: quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1.6 }}
            style={{ textAlign: "right" }}
          >
            <p
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(18px, 2.2vw, 32px)",
                lineHeight: 1.35,
                color: S.cream,
                marginBottom: "16px",
              }}
            >
              The most important discoveries<br />
              begin with noticing what<br />
              others overlook.
            </p>
            <div style={{ width: "40px", height: "1px", background: S.gold, marginLeft: "auto" }} />
          </motion.div>
        </div>
      </section>

      {/* ── PAPER LINK BAR ── */}
      <a
        href="/paper"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          padding: "18px 40px",
          background: S.dark2,
          borderBottom: `1px solid ${S.dim}`,
          textDecoration: "none",
          transition: "background 0.3s",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = "#1a1710")}
        onMouseLeave={e => (e.currentTarget.style.background = S.dark2)}
      >
        <span style={{ width: "24px", height: "1px", background: S.gold, display: "inline-block" }} />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: S.gold,
            fontWeight: 300,
          }}
        >
          Also available as a scientific paper
        </span>
        <span style={{ width: "24px", height: "1px", background: S.gold, display: "inline-block" }} />
      </a>

      {/* ── 01 — THE JOURNEY ── */}
      <section
        style={{
          background: S.bg,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          padding: "100px 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: "-10px",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(160px, 22vw, 320px)",
            color: S.cream,
            opacity: 0.025,
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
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
      <section
        style={{
          background: S.bg,
          minHeight: "100dvh",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            flex: "1 1 360px",
            minHeight: "50vh",
            background: "#0f0d08",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 40px",
            borderRight: `1px solid ${S.dim}`,
          }}
        >
          <motion.div {...inView} style={{ textAlign: "center", maxWidth: "400px" }}>
            <p style={{ ...labelStyle, textAlign: "center" }}>Specialisations</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "32px" }}>
              {[
                "Preclinical R&D",
                "Assay Design & R&D Operations",
                "Immunology & Autoimmunity",
                "Product Formulation & Development",
                "Customer Acquisition & Sales",
                "Consumer Brand Building",
              ].map(area => (
                <div
                  key={area}
                  style={{
                    borderLeft: `2px solid ${S.gold}`,
                    paddingLeft: "16px",
                    textAlign: "left",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: S.cream,
                    letterSpacing: "0.04em",
                  }}
                >
                  {area}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div
          style={{
            flex: "1 1 360px",
            padding: "100px 56px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <motion.div {...inView} style={{ maxWidth: "520px" }}>
            <p style={labelStyle}>The Scientist</p>
            <h2 style={{ ...headingStyle, fontSize: "clamp(30px, 4vw, 62px)" }}>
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
      <section
        style={{
          background: S.bg,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%,-50%)",
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(200px, 35vw, 560px)",
            color: S.cream,
            opacity: 0.02,
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          03
        </span>
        <motion.div
          {...inView}
          style={{ maxWidth: "760px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <div style={{ width: "36px", height: "1px", background: S.gold, marginBottom: "32px" }} />
          <p style={{ ...labelStyle, textAlign: "center" }}>
            Co-Founder,{" "}
            <a
              href="https://www.instagram.com/rucanaturals"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: S.gold, textDecoration: "none", borderBottom: `1px solid ${S.dim}` }}
            >
              Ruca Naturals
            </a>
          </p>
          <h2 style={{ ...headingStyle, fontSize: "clamp(30px, 4vw, 62px)", textAlign: "center" }}>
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
      <section
        style={{
          background: S.bg,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 40px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            right: "-20px",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(200px, 35vw, 560px)",
            color: S.cream,
            opacity: 0.02,
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          04
        </span>
        <motion.div
          {...inView}
          style={{ maxWidth: "760px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <div style={{ width: "36px", height: "1px", background: S.gold, marginBottom: "32px" }} />
          <p style={{ ...labelStyle, textAlign: "center" }}>Founder, Aura</p>
          <h2
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontWeight: 400,
              fontSize: "clamp(30px, 4vw, 62px)",
              lineHeight: 1.15,
              color: S.cream,
              marginBottom: "36px",
              textAlign: "center",
            }}
          >
            I built Aura for the version of me who sat
            in a doctor's office for the seventh time
            and was told everything looked fine.
          </h2>
          <p style={{ ...bodyStyle, textAlign: "center", marginBottom: "52px", maxWidth: "560px", margin: "0 auto 52px" }}>
            I spent years building tools that helped pharmaceutical companies understand the body.
            Aura does the same thing for the woman herself. Her cycle, her hormones, her patterns,
            before anyone else tells her what they mean. The science is not new. The access is.
          </p>
          <a
            href="https://meetaura.in"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "15px 52px",
              border: `1px solid ${S.gold}`,
              color: S.gold,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.35s, color 0.35s",
              background: "transparent",
              marginBottom: "52px",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = S.gold;
              (e.currentTarget as HTMLAnchorElement).style.color = S.bg;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = S.gold;
            }}
          >
            Meet Aura
          </a>
          <div style={{ width: "36px", height: "1px", background: S.gold, margin: "0 auto 24px" }} />
          <p style={{ ...labelStyle, textAlign: "center", color: S.muted }}>
            Femtech / Currently Building
          </p>
        </motion.div>
      </section>

      {/* ── CONTACT ── */}
      <section
        style={{
          background: "#0d0a08",
          padding: "120px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          borderTop: `1px solid ${S.dim}`,
        }}
      >
        <motion.div {...inView} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <p style={{ ...labelStyle, textAlign: "center", marginBottom: "36px" }}>Say hello</p>
          <h2
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontWeight: 400,
              fontSize: "clamp(28px, 4vw, 58px)",
              lineHeight: 1.2,
              color: S.cream,
              marginBottom: "52px",
            }}
          >
            Every experiment<br />starts with a conversation.
          </h2>
          <a
            href="mailto:sahni.priyanka30@gmail.com"
            style={contactLinkStyle(S)}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = S.cream;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = S.cream;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = S.gold;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = S.gold;
            }}
          >
            sahni.priyanka30@gmail.com
          </a>
          <a
            href="https://www.instagram.com/alilbitpri"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...contactLinkStyle(S), marginTop: "12px" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = S.cream;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = S.cream;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.color = S.gold;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = S.gold;
            }}
          >
            @alilbitpri
          </a>
          <div style={{ width: "32px", height: "1px", background: S.dim, margin: "56px auto 24px" }} />
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: S.dim,
              fontWeight: 300,
            }}
          >
            © 2026 Priyanka Sahni
          </p>
        </motion.div>
      </section>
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
  fontFamily: "'DM Serif Display', serif",
  fontWeight: 400,
  fontSize: "clamp(34px, 5vw, 76px)",
  lineHeight: 1.1,
  color: "#f0ebe0",
  marginBottom: "30px",
};

const bodyStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 300,
  fontSize: "15px",
  lineHeight: 1.9,
  color: "#f0ebe0",
};

function contactLinkStyle(S: { gold: string; bg: string; muted: string }): React.CSSProperties {
  return {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 300,
    fontSize: "15px",
    color: S.gold,
    textDecoration: "none",
    borderBottom: `1px solid ${S.gold}`,
    paddingBottom: "4px",
    letterSpacing: "0.02em",
    transition: "color 0.3s, border-color 0.3s",
  };
}
