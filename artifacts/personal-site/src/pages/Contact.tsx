import React, { useEffect, useRef, useState } from "react";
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

const CALENDLY_URL = "https://calendly.com/sahni-priyanka30/30min";

const inView = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.9, ease: "easeOut" },
};

function NavLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const style: React.CSSProperties = {
    color: S.muted,
    fontSize: "10px",
    letterSpacing: "0.28em",
    textTransform: "uppercase",
    textDecoration: "none",
    fontWeight: 300,
    transition: "color 0.3s",
    fontFamily: "'Inter', sans-serif",
  };
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={style}
        onMouseEnter={e => (e.currentTarget.style.color = S.gold)}
        onMouseLeave={e => (e.currentTarget.style.color = S.muted)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} style={style}
      onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = S.gold)}
      onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = S.muted)}>
      {children}
    </Link>
  );
}

function CalendlyWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (loaded && ref.current && (window as any).Calendly) {
      (window as any).Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: ref.current,
        prefill: {},
        utm: {},
      });
    }
  }, [loaded]);

  return (
    <div style={{ marginTop: "64px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "32px" }}>
        <div style={{ width: "36px", height: "1px", background: S.gold }} />
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, margin: 0 }}>
          Book a call
        </p>
        <div style={{ flex: 1, height: "1px", background: S.dim }} />
      </div>
      <div
        ref={ref}
        style={{
          minWidth: "320px",
          height: "700px",
          borderRadius: "2px",
          overflow: "hidden",
          border: `1px solid ${S.dim}`,
          background: "#0d0b09",
        }}
      />
      {!loaded && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "200px", color: S.muted, fontSize: "12px", letterSpacing: "0.2em", fontFamily: "'Inter', sans-serif" }}>
          Loading calendar…
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{ background: S.bg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center",
        transition: "background 0.5s",
        background: scrolled ? "rgba(10,10,10,0.92)" : "rgba(10,10,10,0.6)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${scrolled ? S.dim : "transparent"}`,
      }}>
        <Link href="/">
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.cream, fontWeight: 300, cursor: "pointer" }}>
            Priyanka Sahni
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <NavLink href="/publications">Publications</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>
      </nav>

      {/* HERO — split layout */}
      <section style={{ padding: "140px 40px 80px", maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr auto", gap: "80px", alignItems: "center" }}>
        <motion.div {...inView}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "24px" }}>
            Contact
          </p>
          <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(44px, 5.5vw, 86px)", lineHeight: 1.0, color: S.cream, margin: "0 0 36px", letterSpacing: "-0.01em" }}>
            Every experiment<br />starts with a<br />conversation.
          </h1>
          <div style={{ width: "48px", height: "1px", background: S.gold, marginBottom: "48px" }} />
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.9, color: S.muted, maxWidth: "420px" }}>
            Whether you want to talk science, explore a collaboration, or just say hello —
            my inbox is always open.
          </p>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
          style={{ flexShrink: 0 }}
        >
          <div style={{ position: "relative", width: "clamp(200px, 22vw, 320px)" }}>
            {/* thin gold border offset */}
            <div style={{ position: "absolute", top: "14px", left: "14px", right: "-14px", bottom: "-14px", border: `1px solid ${S.gold}`, opacity: 0.35 }} />
            <img
              src="/priyanka.jpg"
              alt="Priyanka Sahni"
              style={{ position: "relative", width: "100%", display: "block", objectFit: "cover", aspectRatio: "3/4", filter: "grayscale(15%)" }}
            />
          </div>
        </motion.div>
      </section>

      {/* CONTACT LINKS */}
      <section style={{ padding: "0 40px 80px", maxWidth: "900px", margin: "0 auto" }}>
        <motion.div {...inView} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {[
            { label: "Email", value: "sahni.priyanka30@gmail.com", href: "mailto:sahni.priyanka30@gmail.com" },
            { label: "Instagram", value: "@alilbitpri", href: "https://www.instagram.com/alilbitpri" },
            { label: "Aura", value: "meetaura.in", href: "https://meetaura.in" },
          ].map(({ label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                padding: "24px 0",
                borderBottom: `1px solid ${S.dim}`,
                textDecoration: "none",
                transition: "opacity 0.3s",
                gap: "20px",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: S.muted, fontWeight: 300, minWidth: "80px" }}>
                {label}
              </span>
              <span style={{ fontFamily: SERIF, fontSize: "clamp(18px, 2.4vw, 28px)", fontWeight: 400, color: S.cream, flex: 1 }}>
                {value}
              </span>
              <span style={{ color: S.gold, fontSize: "18px", fontFamily: SERIF }}>→</span>
            </a>
          ))}
        </motion.div>

        {/* CALENDLY */}
        <motion.div {...inView}>
          <CalendlyWidget />
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0d0a08", padding: "40px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", borderTop: `1px solid ${S.dim}` }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: S.dim, fontWeight: 300, margin: 0 }}>
          © 2026 Priyanka Sahni
        </p>
        <Link href="/" style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: S.muted, textDecoration: "none", fontWeight: 300 }}>
          ← Back to site
        </Link>
      </footer>
    </div>
  );
}
