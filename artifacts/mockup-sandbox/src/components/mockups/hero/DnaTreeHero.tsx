const SERIF = "'Cormorant Garamond', serif";

const S = {
  bg: "#0a0a0a",
  cream: "#f0ebe0",
  gold: "#c8a96e",
  muted: "#8a8070",
  dim: "#2a2520",
};

export function DnaTreeHero() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
        rel="stylesheet"
      />
      <section style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", background: S.bg }}>
        <img
          src="/__mockup/dna-tree.png"
          alt="DNA Tree"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            filter: "grayscale(100%)",
          }}
        />
        {/* lighter overlay so the image shows through */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0.42) 40%, rgba(10,10,10,0.72) 68%, rgba(10,10,10,0.96) 100%)",
          }}
        />

        {/* Nav */}
        <nav style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "28px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.cream, fontWeight: 300 }}>
            Priyanka Sahni
          </span>
          <div style={{ display: "flex", gap: "32px" }}>
            {["Publications", "Contact"].map(link => (
              <span key={link} style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: S.muted, fontWeight: 300 }}>
                {link}
              </span>
            ))}
          </div>
        </nav>

        {/* Hero content */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 40px 52px",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "36px",
            alignItems: "end",
          }}
        >
          {/* Portrait */}
          <div style={{ flexShrink: 0, paddingBottom: "4px" }}>
            <img
              src="/__mockup/priyanka.jpg"
              alt="Priyanka Sahni"
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center top",
                border: `1.5px solid ${S.gold}`,
                opacity: 0.92,
                filter: "grayscale(20%)",
              }}
            />
          </div>

          {/* Text block */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "end" }}>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "8px" }}>
                Scientist · Founder · Builder
              </p>
              <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 1.0, color: S.cream, margin: "0 0 12px", letterSpacing: "-0.01em" }}>
                Priyanka<br />Sahni
              </h1>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: S.muted, letterSpacing: "0.04em", margin: 0, lineHeight: 1.6 }}>
                Biotech researcher & founder<br />based in San Francisco
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <p style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 300, fontSize: "clamp(18px, 2.2vw, 32px)", lineHeight: 1.4, color: S.cream, marginBottom: "16px" }}>
                The most important discoveries<br />
                begin with noticing what<br />
                others overlook.
              </p>
              <div style={{ width: "40px", height: "1px", background: S.gold, marginLeft: "auto" }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
