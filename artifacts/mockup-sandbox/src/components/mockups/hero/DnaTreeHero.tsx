import { useEffect, useState } from "react";

const SERIF = "'Cormorant Garamond', serif";

const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
  dim: "#2a2520",
};

const ANNOTATIONS = [
  {
    id: "roots",
    label: "Roots",
    detail: "Grounded in family, culture, and the genes that made me.",
    style: { bottom: "26%", left: "50%", transform: "translateX(-50%)" },
    lineDir: "down" as const,
  },
  {
    id: "dna",
    label: "The Double Helix",
    detail: "A career built at the intersection of molecules and meaning.",
    style: { top: "42%", right: "12%" },
    lineDir: "left" as const,
  },
  {
    id: "branches",
    label: "Branches",
    detail: "Personal and professional growth — I thrive in what challenges me.",
    style: { top: "14%", left: "50%", transform: "translateX(-50%)" },
    lineDir: "down" as const,
  },
];

// pan keyframes simulated via JS-driven slight transforms
const PAN_STEPS = [
  { scale: 1.08, tx: 0,    ty: 0 },
  { scale: 1.12, tx: -18,  ty: -12 },
  { scale: 1.10, tx: 0,    ty: -22 },
  { scale: 1.12, tx:  18,  ty: -12 },
  { scale: 1.08, tx: 0,    ty: 0 },
];

function useSlowPan(durationPerStep = 4000) {
  const [idx, setIdx] = useState(0);
  const [frac, setFrac] = useState(0);

  useEffect(() => {
    let start = performance.now();
    let raf: number;
    function tick(now: number) {
      const elapsed = (now - start) % (durationPerStep * (PAN_STEPS.length - 1));
      const stepF = elapsed / durationPerStep;
      const stepI = Math.floor(stepF) % (PAN_STEPS.length - 1);
      const stepFrac = stepF - Math.floor(stepF);
      setIdx(stepI);
      setFrac(stepFrac);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationPerStep]);

  const from = PAN_STEPS[idx];
  const to   = PAN_STEPS[(idx + 1) % PAN_STEPS.length];
  const ease = frac < 0.5 ? 2 * frac * frac : -1 + (4 - 2 * frac) * frac;
  const scale = from.scale + (to.scale - from.scale) * ease;
  const tx    = from.tx    + (to.tx    - from.tx)    * ease;
  const ty    = from.ty    + (to.ty    - from.ty)    * ease;

  return `scale(${scale}) translate(${tx}px, ${ty}px)`;
}

export function DnaTreeHero() {
  const transform = useSlowPan(5000);

  // Cycle through annotations + a "clear" beat
  const BEAT = 3800;
  const TOTAL = ANNOTATIONS.length + 1; // +1 for blank beat
  const [beat, setBeat] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setBeat(b => (b + 1) % TOTAL);
        setVisible(true);
      }, 500);
    }, BEAT);
    return () => clearInterval(id);
  }, []);

  const annotation = beat < ANNOTATIONS.length ? ANNOTATIONS[beat] : null;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
        rel="stylesheet"
      />

      <section
        style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", background: S.bg }}
      >
        {/* Animated image */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <img
            src="/__mockup/dna-tree.png"
            alt="DNA Tree of Life"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: "grayscale(100%)",
              transform,
              transformOrigin: "center center",
              willChange: "transform",
            }}
          />
        </div>

        {/* Gradient overlay — lighter in centre */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,10,10,0.32) 0%, rgba(10,10,10,0.28) 38%, rgba(10,10,10,0.60) 65%, rgba(10,10,10,0.97) 100%)",
        }} />

        {/* Nav */}
        <nav style={{
          position: "absolute", top: 0, left: 0, right: 0,
          padding: "28px 40px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.cream, fontWeight: 300 }}>
            Priyanka Sahni
          </span>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Publications", "Contact"].map(l => (
              <span key={l} style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: S.muted, fontWeight: 300 }}>
                {l}
              </span>
            ))}
          </div>
        </nav>

        {/* Floating annotation */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          transition: "opacity 0.5s",
          opacity: annotation && visible ? 1 : 0,
        }}>
          {annotation && (
            <div style={{ position: "absolute", ...annotation.style, textAlign: "center" }}>
              <div style={{
                display: "inline-block",
                padding: "10px 22px",
                border: `1px solid rgba(200,169,110,0.6)`,
                background: "rgba(10,10,10,0.45)",
                backdropFilter: "blur(4px)",
                maxWidth: "260px",
              }}>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "9px",
                  letterSpacing: "0.35em", textTransform: "uppercase",
                  color: S.gold, margin: "0 0 6px", fontWeight: 400,
                }}>
                  {annotation.label}
                </p>
                <p style={{
                  fontFamily: SERIF, fontStyle: "italic",
                  fontSize: "15px", fontWeight: 300,
                  color: S.cream, margin: 0, lineHeight: 1.5,
                }}>
                  {annotation.detail}
                </p>
              </div>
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
                fontFamily: "'Inter', sans-serif", fontSize: "10px",
                letterSpacing: "0.35em", textTransform: "uppercase",
                color: S.gold, fontWeight: 300, marginBottom: "8px",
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
                fontSize: "clamp(17px, 2vw, 28px)", lineHeight: 1.45,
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
