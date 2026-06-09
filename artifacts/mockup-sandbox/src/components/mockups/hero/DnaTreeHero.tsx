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
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.35) 40%, rgba(10,10,10,0.82) 70%, rgba(10,10,10,0.98) 100%)",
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

        {/* Hero text */}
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
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "12px" }}>
              Scientist, Founder, Builder
            </p>
            <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(44px, 6vw, 88px)", lineHeight: 1.0, color: S.cream, margin: 0, letterSpacing: "-0.01em" }}>
              Priyanka<br />Sahni
            </h1>
          </div>

          <div style={{ textAlign: "right" }}>
            <p style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 300, fontSize: "clamp(20px, 2.4vw, 36px)", lineHeight: 1.35, color: S.cream, marginBottom: "16px" }}>
              The most important discoveries<br />
              begin with noticing what<br />
              others overlook.
            </p>
            <div style={{ width: "40px", height: "1px", background: S.gold, marginLeft: "auto" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
