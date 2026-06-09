import { useEffect, useState } from "react";

const SERIF = "'Cormorant Garamond', serif";
const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
};

const ANNOTATIONS = [
  {
    label: "Roots",
    detail: "Family. Genes. Gratitude for where I come from.",
    top: "66%", left: "50%", tx: "-50%",
  },
  {
    label: "The Double Helix",
    detail: "A career built at the bench — in the language of life itself.",
    top: "42%", left: "72%", tx: "0%",
  },
  {
    label: "Branches",
    detail: "Growth. Curiosity. I thrive in what challenges me.",
    top: "10%", left: "50%", tx: "-50%",
  },
];

export function DnaTreeHero() {
  const [beat, setBeat]   = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setShown(false);
      setTimeout(() => {
        setBeat(b => (b + 1) % (ANNOTATIONS.length + 1));
        setShown(true);
      }, 700);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const ann = beat < ANNOTATIONS.length ? ANNOTATIONS[beat] : null;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
        rel="stylesheet"
      />
      <style>{`
        /*
          Spinning layer trick:
          - Static image provides the background texture
          - Spinning image uses mix-blend-mode: multiply + high contrast
            so only the near-black tree elements are visible as they rotate;
            near-white background areas multiply away to reveal the static layer
        */
        @keyframes spinTree {
          from { transform: perspective(1400px) rotateY(0deg); }
          to   { transform: perspective(1400px) rotateY(360deg); }
        }
        .spin-layer {
          animation: spinTree 20s linear infinite;
          transform-origin: center center;
          will-change: transform;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section style={{
        position: "relative", width: "100%", height: "100vh",
        overflow: "hidden",
        /* approximate grayscale of the sepia image background */
        background: "#b8b2a6",
      }}>

        {/* ── Layer 1: static background image ── */}
        <img
          src="/__mockup/dna-tree.png"
          alt=""
          aria-hidden
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
            filter: "grayscale(100%) brightness(0.96)",
          }}
        />

        {/* ── Layer 2: spinning tree only ──
            mix-blend-mode: multiply makes the near-white sepia background
            multiply against the static layer (disappears) while the near-black
            tree elements remain visible as they rotate.
            High contrast pushes tree → black, background → white.        */}
        <img
          className="spin-layer"
          src="/__mockup/dna-tree.png"
          alt="Spinning Tree of Life"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
            filter: "grayscale(100%) contrast(6) brightness(0.55)",
            mixBlendMode: "multiply",
          }}
        />

        {/* Gradient — dark bottom for text, barely touches the top */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,10,10,0.18) 0%, rgba(10,10,10,0.12) 38%, rgba(10,10,10,0.55) 65%, rgba(10,10,10,0.97) 100%)",
        }} />

        {/* Nav */}
        <nav style={{
          position: "absolute", top: 0, left: 0, right: 0,
          padding: "28px 40px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{ fontSize: "11px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.cream, fontWeight: 300 }}>
            Priyanka Sahni
          </span>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Publications", "Contact"].map(l => (
              <span key={l} style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: S.cream, fontWeight: 400, opacity: 0.9 }}>
                {l}
              </span>
            ))}
          </div>
        </nav>

        {/* Floating annotation — pure text, no frame */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          opacity: ann && shown ? 1 : 0,
          transition: "opacity 0.7s ease",
        }}>
          {ann && (
            <div style={{
              position: "absolute",
              top: ann.top, left: ann.left,
              transform: `translateX(${ann.tx})`,
              textAlign: "center",
              maxWidth: "220px",
              animation: "fadeUp 0.7s ease forwards",
            }}>
              <p style={{
                fontSize: "9px", letterSpacing: "0.38em",
                textTransform: "uppercase", color: S.gold,
                margin: "0 0 8px", fontWeight: 400,
                textShadow: "0 0 20px rgba(0,0,0,0.9)",
              }}>
                {ann.label}
              </p>
              <div style={{ width: "24px", height: "1px", background: S.gold, opacity: 0.45, margin: "0 auto 10px" }} />
              <p style={{
                fontFamily: SERIF, fontStyle: "italic", fontWeight: 300,
                fontSize: "14px", color: "rgba(240,235,224,0.85)",
                margin: 0, lineHeight: 1.55,
                textShadow: "0 2px 18px rgba(0,0,0,0.95)",
              }}>
                {ann.detail}
              </p>
            </div>
          )}
        </div>

        {/* Bottom hero content */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "0 40px 48px",
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "28px",
          alignItems: "end",
        }}>
          <img
            src="/__mockup/priyanka.jpg"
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
            <div>
              <p style={{
                fontSize: "10px", letterSpacing: "0.35em",
                textTransform: "uppercase", color: S.gold,
                fontWeight: 300, marginBottom: "8px",
              }}>
                Scientist · Founder · Builder
              </p>
              <h1 style={{
                fontFamily: SERIF, fontWeight: 500,
                fontSize: "clamp(44px, 6vw, 84px)",
                lineHeight: 1.0, color: S.cream,
                margin: 0, letterSpacing: "-0.01em",
              }}>
                Priyanka<br />Sahni
              </h1>
            </div>

            <div style={{ textAlign: "right" }}>
              <p style={{
                fontFamily: SERIF, fontStyle: "italic", fontWeight: 300,
                fontSize: "clamp(16px, 1.9vw, 27px)", lineHeight: 1.5,
                color: S.cream, marginBottom: "16px",
              }}>
                I carry my roots.<br />
                I work in the language of life.<br />
                I grow toward what challenges me.
              </p>
              <div style={{ width: "40px", height: "1px", background: S.gold, marginLeft: "auto" }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
