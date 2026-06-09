import { useEffect, useState } from "react";

const SERIF = "'Cormorant Garamond', serif";
const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
};

// Each beat: zoom target + annotation
// translate values shift which part of the tree fills the frame
// (positive ty shifts image down → shows upper part; negative → shows lower)
const BEATS = [
  {
    // Wide establishing shot — no annotation
    label: null, detail: null,
    transform: "scale(1.08) translateY(0%)",
    hold: 2200,
    transition: "transform 2.8s ease-in-out",
  },
  {
    // Zoom into roots (bottom of tree)
    label: "Roots",
    detail: "Family. Genes. Gratitude for where I come from.",
    transform: "scale(2.4) translateY(-18%)",
    hold: 4000,
    transition: "transform 2.8s ease-in-out",
    annotationPos: { bottom: "30%", left: "50%", transform: "translateX(-50%)" },
  },
  {
    // Zoom into DNA trunk (centre)
    label: "The Double Helix",
    detail: "A career built at the bench — in the language of life itself.",
    transform: "scale(2.2) translateY(0%)",
    hold: 4000,
    transition: "transform 2.8s ease-in-out",
    annotationPos: { top: "38%", right: "8%" },
  },
  {
    // Zoom into branches (top of tree)
    label: "Branches",
    detail: "Growth. Curiosity. I thrive in what challenges me.",
    transform: "scale(2.2) translateY(16%)",
    hold: 4000,
    transition: "transform 2.8s ease-in-out",
    annotationPos: { top: "16%", left: "50%", transform: "translateX(-50%)" },
  },
];

export function DnaTreeHero() {
  const [beatIdx, setBeatIdx] = useState(0);
  const [annVisible, setAnnVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function runCycle(idx: number) {
      if (cancelled) return;
      setBeatIdx(idx);
      setAnnVisible(false);

      const beat = BEATS[idx];

      // Show annotation after zoom settles
      const annotationDelay = beat.label ? 1800 : 0;
      const annTimer = setTimeout(() => {
        if (!cancelled) setAnnVisible(true);
      }, annotationDelay);

      // Hold, then advance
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
        cancelled = true;
        clearTimeout(annTimer);
        clearTimeout(holdTimer);
      };
    }

    const cleanup = runCycle(0);
    return () => { cancelled = true; };
  }, []);

  const beat = BEATS[beatIdx];
  const ann  = beat.label ? beat : null;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .tree-img {
          transition: var(--img-transition);
          transform-origin: center center;
          will-change: transform;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px) translateX(var(--ann-tx, 0px)); }
          to   { opacity: 1; transform: translateY(0)  translateX(var(--ann-tx, 0px)); }
        }
      `}</style>

      <section style={{
        position: "relative", width: "100%", height: "100vh",
        overflow: "hidden", background: S.bg,
      }}>

        {/* Image — pans & zooms via CSS transition */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <img
            className="tree-img"
            src="/__mockup/dna-tree.png"
            alt="Tree of Life"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center",
              filter: "grayscale(100%)",
              transform: beat.transform,
              transition: beat.transition,
            } as React.CSSProperties}
          />
        </div>

        {/* Gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.15) 35%, rgba(10,10,10,0.55) 65%, rgba(10,10,10,0.97) 100%)",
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

        {/* Floating annotation — no frame, pure text */}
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
            }}
          >
            <p style={{
              fontSize: "9px", letterSpacing: "0.38em",
              textTransform: "uppercase", color: S.gold,
              margin: "0 0 8px", fontWeight: 400,
              textShadow: "0 0 20px rgba(0,0,0,1)",
            }}>
              {ann.label}
            </p>
            <div style={{ width: "24px", height: "1px", background: S.gold, opacity: 0.4, margin: "0 auto 10px" }} />
            <p style={{
              fontFamily: SERIF, fontStyle: "italic", fontWeight: 300,
              fontSize: "14px", color: "rgba(240,235,224,0.88)",
              margin: 0, lineHeight: 1.6,
              textShadow: "0 2px 18px rgba(0,0,0,0.95)",
            }}>
              {ann.detail}
            </p>
          </div>
        )}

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
