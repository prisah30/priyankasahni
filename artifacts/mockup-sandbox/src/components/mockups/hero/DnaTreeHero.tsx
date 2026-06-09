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
    top: "68%", left: "50%", transform: "translateX(-50%)",
  },
  {
    label: "The Double Helix",
    detail: "A career built at the bench — in the language of life itself.",
    top: "44%", left: "72%",
  },
  {
    label: "Branches",
    detail: "Growth. Curiosity. I thrive in what challenges me.",
    top: "12%", left: "50%", transform: "translateX(-50%)",
  },
];

export function DnaTreeHero() {
  const [beat, setBeat]     = useState(0);
  const [shown, setShown]   = useState(true);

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
        @keyframes orbit {
          0%   { transform: perspective(900px) scale(1.22) translate(0px,   12px) rotateY(-18deg) rotateX(2deg); }
          12%  { transform: perspective(900px) scale(1.18) translate(-28px,  2px) rotateY(-9deg)  rotateX(1deg); }
          25%  { transform: perspective(900px) scale(1.15) translate(-40px, -10px) rotateY(0deg)   rotateX(0deg); }
          38%  { transform: perspective(900px) scale(1.18) translate(-22px, -20px) rotateY(9deg)   rotateX(-1deg); }
          50%  { transform: perspective(900px) scale(1.22) translate(0px,  -24px) rotateY(18deg)  rotateX(-2deg); }
          62%  { transform: perspective(900px) scale(1.18) translate(28px,  -14px) rotateY(9deg)  rotateX(-1deg); }
          75%  { transform: perspective(900px) scale(1.15) translate(40px,  -4px) rotateY(0deg)   rotateX(0deg); }
          88%  { transform: perspective(900px) scale(1.18) translate(22px,   8px) rotateY(-9deg)  rotateX(1deg); }
          100% { transform: perspective(900px) scale(1.22) translate(0px,   12px) rotateY(-18deg) rotateX(2deg); }
        }

        .orbit-img {
          animation: orbit 28s linear infinite;
          transform-origin: center center;
          will-change: transform;
        }

        @keyframes fadeText {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0px); }
        }
      `}</style>

      <section style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", background: S.bg }}>

        {/* Orbiting image */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <img
            className="orbit-img"
            src="/__mockup/dna-tree.png"
            alt="Tree of Life"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: "grayscale(100%)",
            }}
          />
        </div>

        {/* Gradient */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.22) 35%, rgba(10,10,10,0.58) 65%, rgba(10,10,10,0.97) 100%)",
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
              <span key={l} style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: S.muted, fontWeight: 300 }}>
                {l}
              </span>
            ))}
          </div>
        </nav>

        {/* Floating annotation — no frame, just text */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          opacity: ann && shown ? 1 : 0,
          transition: "opacity 0.7s ease",
        }}>
          {ann && (
            <div style={{
              position: "absolute",
              top: ann.top,
              left: ann.left,
              transform: ann.transform ?? "none",
              textAlign: "center",
              maxWidth: "240px",
              animation: shown ? "fadeText 0.7s ease forwards" : "none",
            }}>
              <p style={{
                fontSize: "9px", letterSpacing: "0.38em",
                textTransform: "uppercase", color: S.gold,
                margin: "0 0 8px", fontWeight: 400,
                textShadow: "0 0 24px rgba(0,0,0,1)",
              }}>
                {ann.label}
              </p>
              <div style={{ width: "28px", height: "1px", background: S.gold, opacity: 0.5, margin: "0 auto 10px" }} />
              <p style={{
                fontFamily: SERIF, fontStyle: "italic", fontWeight: 300,
                fontSize: "15px", color: "rgba(240,235,224,0.88)",
                margin: 0, lineHeight: 1.55,
                textShadow: "0 2px 20px rgba(0,0,0,0.9)",
              }}>
                {ann.detail}
              </p>
            </div>
          )}
        </div>

        {/* Bottom content */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "0 40px 48px",
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "28px",
          alignItems: "end",
        }}>
          {/* Portrait */}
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
