import React, { useState } from "react";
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
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.9, ease: "easeOut" },
};

const papers = [
  {
    id: 1,
    year: "2025",
    journal: "Journal of Cystic Fibrosis",
    type: "Conference Abstract",
    title: "An LC-MS Method for Detection of CFTR Protein In Vitro and In Pulmonary Tissues",
    authors: "Meng H., Hsu T.-L., Ceballos Diaz C., Fesseha R., Sahni P., Sherman S., Li S., Cefalu J., Chen J., Kharitonov V., Lockhart D.J., Couch J.A., Weinberg M., Clark H.",
    abstract:
      "CFTR protein quantification in biological matrices remains a critical challenge in evaluating the pharmacodynamic response to CFTR modulator therapies. This study describes the development and application of a liquid chromatography–mass spectrometry (LC-MS) method enabling sensitive, reproducible detection of CFTR protein both in vitro and in pulmonary tissue samples. The method provides a robust analytical platform for preclinical and translational studies, supporting the characterisation of CFTR expression levels and modulation across experimental models of cystic fibrosis.",
    doi: "10.1016/j.jcf.2025.03.067",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S1569199325001638",
  },
  {
    id: 2,
    year: "2025",
    journal: "American Journal of Respiratory and Critical Care Medicine",
    type: "Conference Abstract",
    title: "Development of an Inhalation LNP Therapy for the Treatment of Lung Disease in A1AT-Deficiency Disorder, Utilizing an A1AT KO Ferret Model",
    authors: "Chen J., Sahni P., Fakhari S., Shilotri M., Hsu T.-L., Ceballos-Diaz C., Tejera B., et al.",
    abstract:
      "Alpha-1 antitrypsin (A1AT) deficiency is a hereditary disorder that leads to progressive lung disease through unopposed neutrophil elastase activity. This study presents the development of an inhaled lipid nanoparticle (LNP) platform designed to deliver A1AT replacement therapy directly to the pulmonary compartment. Using an A1AT knockout ferret model that closely recapitulates the human disease phenotype, the work evaluates the pharmacokinetics, biodistribution, and therapeutic efficacy of the inhalation LNP formulation, offering a promising non-invasive route for addressing the underlying protein deficiency at the site of pathology.",
    doi: "10.1164/ajrccm.2025.211.abstracts.a3055",
    link: "https://academic.oup.com/ajrccm/article/211/Supplement_1/A3055/8332814",
  },
];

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

export default function Publications() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div style={{ background: S.bg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(10,10,10,0.92)", backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${S.dim}`,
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

      {/* HEADER */}
      <section style={{ padding: "160px 40px 80px", maxWidth: "900px", margin: "0 auto" }}>
        <motion.div {...inView}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.35em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "24px" }}>
            Research
          </p>
          <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(44px, 6vw, 90px)", lineHeight: 1.0, color: S.cream, margin: "0 0 32px", letterSpacing: "-0.01em" }}>
            Publications
          </h1>
          <div style={{ width: "48px", height: "1px", background: S.gold, marginBottom: "48px" }} />
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.9, color: S.muted, maxWidth: "560px" }}>
            Peer-reviewed research in immunology, autoimmunity, and women's health. The science
            that informs the questions still worth asking.
          </p>
        </motion.div>
      </section>

      {/* PAPERS */}
      <section style={{ padding: "0 40px 120px", maxWidth: "900px", margin: "0 auto" }}>
        {papers.map((paper, i) => (
          <motion.div
            key={paper.id}
            {...inView}
            transition={{ duration: 0.9, delay: i * 0.12, ease: "easeOut" }}
          >
            <div
              style={{
                borderTop: `1px solid ${S.dim}`,
                padding: "48px 0",
                cursor: "pointer",
              }}
              onClick={() => setExpanded(expanded === paper.id ? null : paper.id)}
            >
              {/* Top row */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "20px", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: S.gold, fontWeight: 300 }}>
                    {paper.year}
                  </span>
                  <span style={{ width: "1px", height: "12px", background: S.dim, display: "inline-block" }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: S.muted, fontWeight: 300 }}>
                    {paper.type}
                  </span>
                </div>
                <span style={{ fontFamily: SERIF, fontSize: "22px", color: S.gold, transition: "transform 0.3s", display: "inline-block", transform: expanded === paper.id ? "rotate(45deg)" : "rotate(0deg)" }}>
                  +
                </span>
              </div>

              {/* Title */}
              <h2 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: "clamp(24px, 3vw, 42px)", lineHeight: 1.1, color: S.cream, margin: "0 0 12px", letterSpacing: "-0.005em" }}>
                {paper.title}
              </h2>

              {/* Authors + journal */}
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: S.muted, margin: "0 0 4px", letterSpacing: "0.03em" }}>
                {paper.authors}
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, fontStyle: "italic", color: S.muted, margin: 0, letterSpacing: "0.02em" }}>
                {paper.journal}
              </p>

              {/* Expandable abstract */}
              {expanded === paper.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div style={{ paddingTop: "32px", borderTop: `1px solid ${S.dim}`, marginTop: "32px" }}>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: S.gold, fontWeight: 300, marginBottom: "16px" }}>
                      Abstract
                    </p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.9, color: S.cream, maxWidth: "680px", marginBottom: "28px" }}>
                      {paper.abstract}
                    </p>
                    <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: S.muted, fontWeight: 300 }}>
                        DOI: {paper.doi}
                      </span>
                      {paper.link !== "#" && (
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "10px",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            color: S.gold,
                            textDecoration: "none",
                            borderBottom: `1px solid ${S.dim}`,
                            paddingBottom: "2px",
                            fontWeight: 300,
                          }}
                        >
                          View paper →
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}

        {/* End rule */}
        <div style={{ borderTop: `1px solid ${S.dim}` }} />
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
