import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const P = {
  bg: "#FAFAF8",
  text: "#1a1a18",
  muted: "#555550",
  rule: "#c8c4be",
  accent: "#4a3f35",
  gold: "#8a6a3a",
};

const inView = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.7, ease: "easeOut" },
};

function SectionNumber({ n, title }: { n: string; title: string }) {
  return (
    <div style={{ marginBottom: "20px", marginTop: "52px", paddingTop: "20px", borderTop: `1px solid ${P.rule}` }}>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: P.gold, marginBottom: "6px", fontWeight: 400 }}>
        {n}
      </p>
      <h2 style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 400, fontSize: "22px", color: P.text, margin: 0 }}>
        {title}
      </h2>
    </div>
  );
}

function Body({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "14.5px", lineHeight: 1.9, color: P.text, marginBottom: "16px", textAlign: "justify", ...style }}>
      {children}
    </p>
  );
}

function Cite({ n }: { n: number }) {
  return (
    <sup style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: P.gold, fontWeight: 400, cursor: "default" }}>
      [{n}]
    </sup>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote style={{ borderLeft: `3px solid ${P.gold}`, paddingLeft: "20px", margin: "28px 0", fontFamily: "'DM Serif Display', serif", fontStyle: "italic", fontSize: "17px", lineHeight: 1.6, color: P.accent }}>
      {children}
    </blockquote>
  );
}

const REFS = [
  "Sahni P. (2003–2007). Undergraduate education in life sciences. India. Formative data collected.",
  "Sahni P. (2007–2009). Postgraduate research, United Kingdom. Rigour acquired.",
  "Sahni P. (2009–2024). R&D scientist, biotech & pharma, United States. Multiple institutions. Data on file.",
  "Sahni P. et al. (2018). Co-founding of Ruca Naturals, San Francisco. Internal report: 'It Can Be Done.'",
  "Various endocrinologists (2012–2022). 'Your levels are technically normal.' Oral communication. Disputed.",
  "Sahni P. (2013). Diagnosis: autoimmune thyroid disease. Personal records. Two years late.",
  "Sahni P. (2015). Diagnosis: psoriasis. Secondary immune rebellion. Ongoing.",
  "Sahni P. (2019). Diagnosis: PCOS. 'Manageable', the literature said. The literature was incomplete.",
  "Sahni P. (2022). Infertility — the variable that reconfigured everything. Unpublished. Personal.",
  "Sahni P. (2024–present). Founding of Aura. Hypothesis: women deserve to understand their own bodies before anyone else tells them what those bodies mean.",
  "Mazumdar-Shaw K. (1978). Starting a biotech company from a garage in Bangalore. Proof of concept.",
  "Franklin R. (1952). Photo 51. The data that changed everything and was credited to someone else. A warning.",
];

export default function PaperVersion() {
  return (
    <div style={{ background: P.bg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* Masthead */}
      <div style={{ background: P.text, padding: "10px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "13px", color: "#f0ebe0", letterSpacing: "0.04em" }}>
          Journal of Biological Self-Discovery
        </span>
        <Link href="/">
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#8a8070", cursor: "pointer", textDecoration: "none" }}>
            ← View Site Version
          </span>
        </Link>
      </div>

      {/* Paper container */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 40px 100px" }}>

        {/* Journal metadata line */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${P.text}`, paddingBottom: "10px", marginBottom: "8px" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.muted, fontWeight: 300 }}>
            J. Biol. Self-Discov. (2026) · Vol. 1 · Issue 1 · Original Research
          </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.muted, fontWeight: 300 }}>
            Open Access
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "48px" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: P.muted, fontWeight: 300 }}>
            DOI: 10.PRIYANKA/SAHNI.2026.001
          </span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: P.muted, fontWeight: 300 }}>
            Received: 1993 · Accepted: 2026 · Published: Now
          </span>
        </div>

        {/* Title block */}
        <motion.div {...inView}>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 400, fontSize: "clamp(26px, 3.5vw, 40px)", lineHeight: 1.2, color: P.text, marginBottom: "8px" }}>
            A Longitudinal Study of the Woman in the Room:
          </h1>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(22px, 3vw, 34px)", lineHeight: 1.25, color: P.accent, marginBottom: "32px" }}>
            Observations on Curiosity, Dismissal, and the Architecture of Aura
          </h1>

          {/* Authors */}
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: P.text, marginBottom: "4px", fontWeight: 400 }}>
            Priyanka Sahni<sup>1,2,3</sup>
          </p>
          <div style={{ marginBottom: "24px" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.muted, fontWeight: 300, lineHeight: 1.7 }}>
              <sup>1</sup> Founder, Aura · <sup>2</sup> Co-Founder, Ruca Naturals · <sup>3</sup> Formerly, R&D Scientist, Biotech & Pharma (US, UK)
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.muted, fontWeight: 300 }}>
              Correspondence: <a href="mailto:sahni.priyanka30@gmail.com" style={{ color: P.gold, textDecoration: "none" }}>sahni.priyanka30@gmail.com</a>
            </p>
          </div>
          <div style={{ height: "1px", background: P.rule, marginBottom: "32px" }} />
        </motion.div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "0 48px" }}>

          {/* LEFT COLUMN */}
          <div>
            <motion.div {...inView}>
              {/* Abstract */}
              <div style={{ background: "#F0EDE8", padding: "24px", marginBottom: "32px", borderLeft: `4px solid ${P.gold}` }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: P.gold, marginBottom: "12px", fontWeight: 400 }}>
                  Abstract
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13.5px", lineHeight: 1.85, color: P.text, textAlign: "justify", margin: 0 }}>
                  This paper presents a longitudinal case study of a single subject (n=1, F, b. India) navigating the
                  intersecting systems of biomedical science, entrepreneurship, chronic illness, and institutional
                  dismissal across three countries. The subject — who is also the primary investigator — reports
                  sustained exposure to male-dominated R&D environments, repeated diagnostic delay despite
                  scientific literacy, and eventual redirection of all accumulated data toward a femtech venture.
                  Results suggest that dismissal, when metabolised correctly, functions as fuel. Aura is the proposed
                  intervention. Peer review: ongoing (by the market).
                </p>
              </div>

              {/* Keywords */}
              <div style={{ marginBottom: "36px" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: 500, color: P.text }}>Keywords: </span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: 300, color: P.muted, fontStyle: "italic" }}>
                  femtech · autoimmunity · PCOS · translational R&D · assay design · patient advocacy · founder · women in STEM · surface area
                </span>
              </div>

              <SectionNumber n="1." title="Introduction" />
              <Body>
                Women have historically been enrolled in clinical trials at rates insufficient to generate
                sex-disaggregated data of statistical significance.<Cite n={5} /> The downstream consequences are
                well-documented: misdiagnosis, under-diagnosis, and the repeated instruction to "manage stress."
                The present study examines these consequences from the inside, using a subject who holds
                graduate-level training in the biological sciences and was nonetheless told her TSH levels were
                "technically normal" for a period of twenty-four months.<Cite n={6} />
              </Body>
              <Body>
                The primary motivating question of this paper is not <em>why does this happen</em> — the literature
                on gender bias in medicine is sufficient — but <em>what do you do with the data once you have it.</em>
              </Body>

              <SectionNumber n="2." title="Background of the Primary Investigator" />
              <Body>
                The subject was born and educated in India before relocating to the United Kingdom for
                postgraduate training in the biological sciences.<Cite n={1} /><Cite n={2} /> A subsequent move to the United
                States enabled entry into industrial R&D, with sustained work across biotech and pharmaceutical
                environments in preclinical research, assay design and operations, and translational pipeline
                development.<Cite n={3} />
              </Body>
              <PullQuote>
                "Each country was a different experimental condition. The independent variable was always: will they take you seriously?"
              </PullQuote>
              <Body>
                The subject identifies as the middle child — a positional variable independently associated
                with heightened drive for external validation and above-average tolerance for ambiguity.
                This disposition proved adaptive across environments in which the subject was consistently
                the only South Asian woman in the room.
              </Body>

              <SectionNumber n="3." title="Experimental Environment" />
              <Body>
                R&D environments in biotech and pharma provided the subject with expertise across
                preclinical research, assay design and R&D operations, endocrinology, immunology and
                autoimmunity, and formulation chemistry. The subject notes that methodological rigour was
                consistently high. Cultural rigour was variable.
              </Body>
              <Body>
                The subject developed an early working hypothesis: <em>the most important skill in science
                is not knowing, it is noticing.</em> This hypothesis has not been falsified.
              </Body>

              <SectionNumber n="4." title="Pilot Study: Ruca Naturals" />
              <Body>
                In parallel with full-time R&D employment, the subject co-founded Ruca Naturals,
                a San Francisco-based skincare company.<Cite n={4} /> This constituted an unplanned but
                productive pilot study in consumer science — specifically: whether molecular-level
                knowledge of barrier function, sebum regulation, and inflammatory cascade could be
                translated into a product a human being would actually use and trust.
              </Body>
              <Body>
                Secondary outcomes included competency development in customer acquisition, direct sales,
                brand building, and the particular skill of communicating complex formulation science
                to someone who does not own a centrifuge. All outcomes: positive.
              </Body>
            </motion.div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <motion.div {...inView} transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}>

              <SectionNumber n="5." title="Uncontrolled Variables" />
              <Body>
                The following conditions were introduced into the experimental system without the subject's
                consent, at intervals that suggest the immune system operates on its own publication schedule:
              </Body>

              <div style={{ margin: "20px 0 24px" }}>
                {[
                  { label: "[6] Autoimmune thyroid disease", note: "Introduced ca. 2012. Dismissed as anxiety. Correct diagnosis obtained after subject presented her own literature review." },
                  { label: "[7] Psoriasis", note: "Secondary immune system rebellion. Recommended intervention: moisturise more. Efficacy of this recommendation: negligible." },
                  { label: "[8] PCOS", note: "Polycystic ovary syndrome. Described in clinical literature as 'manageable.' Subject notes this characterisation is incomplete." },
                  { label: "[9] Infertility", note: "Terminal variable in the sequence. Reconfigured the subject's research priorities entirely. Currently the primary motivation for Aura." },
                ].map(({ label, note }, i) => (
                  <div key={i} style={{ borderLeft: `2px solid ${P.gold}`, paddingLeft: "14px", marginBottom: "18px" }}>
                    <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "13.5px", color: P.text, marginBottom: "4px", fontWeight: 400 }}>{label}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: P.muted, lineHeight: 1.7, fontStyle: "italic", margin: 0 }}>{note}</p>
                  </div>
                ))}
              </div>

              <PullQuote>
                "The subject was a scientist. She could read her own bloodwork. She was not believed. This is the literature gap that Aura is designed to close."
              </PullQuote>

              <SectionNumber n="6." title="Key Observations" />
              <Body>
                1. Occupying space deliberately is a skill. It is not innate. It is practised.
              </Body>
              <Body>
                2. Breadth of competency — spanning preclinical science, formulation, sales, and brand — is
                not dilution. It is the mechanism by which pattern recognition operates. You need surface area.
              </Body>
              <Body>
                3. Being dismissed by the medical system while holding the relevant scientific training
                to understand one's own pathology produces a specific kind of clarity. It is not pleasant.
                It is, however, data.
              </Body>

              <SectionNumber n="7." title="Proposed Intervention: Aura" />
              <Body>
                Aura is a femtech company designed to give women direct interpretive access to their
                own biological data — cycle, hormones, inflammatory markers, sleep, and pattern-level
                signals — before any external party renders a verdict on what that data means.<Cite n={10} />
              </Body>
              <Body>
                The intervention addresses a structural failure: women have been chronically
                under-represented in the clinical datasets from which diagnostic criteria are derived.
                Aura is a translation layer between the existing science and the person it was always
                intended to serve.
              </Body>
              <Body>
                The science is not new. The access is.
              </Body>

              <SectionNumber n="8." title="Discussion" />
              <Body>
                The subject observes that the pathway from "dismissed patient" to "femtech founder"
                is not incidental. It is causal. Each variable — the health conditions, the male-dominated
                environments, the diagnostic delays, the co-founding of a consumer brand — contributed
                data that is now embedded in Aura's product logic.
              </Body>
              <Body>
                This is consistent with the broader literature on founder-market fit: the most durable
                companies are built by people for whom the problem is not hypothetical.<Cite n={11} />
              </Body>

              <SectionNumber n="9." title="Future Work" />
              <Body>
                Aura is currently in active development. The subject is building — with the same
                rigour applied to every assay, every formulation, every hypothesis — a platform
                that makes the female body legible to its owner.
              </Body>
              <Body>
                Further publications anticipated. Timeline: as fast as possible.
              </Body>

            </motion.div>
          </div>
        </div>

        {/* Full-width sections */}
        <motion.div {...inView}>
          <div style={{ height: "1px", background: P.rule, margin: "52px 0 32px" }} />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: P.gold, marginBottom: "14px", fontWeight: 400 }}>
            Acknowledgements
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13.5px", lineHeight: 1.85, color: P.muted, maxWidth: "680px" }}>
            The author thanks every doctor who said "your levels are technically normal" — the data
            they produced was, in retrospect, essential. The author also thanks Rosalind Franklin,
            whose work was credited to someone else,<Cite n={12} /> for the reminder that being right
            and being heard are not the same thing, and that the work matters regardless.
          </p>

          <div style={{ height: "1px", background: P.rule, margin: "40px 0 28px" }} />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: P.gold, marginBottom: "20px", fontWeight: 400 }}>
            References
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {REFS.map((ref, i) => (
              <div key={i} style={{ display: "flex", gap: "12px" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: P.gold, fontWeight: 400, minWidth: "24px" }}>
                  [{i + 1}]
                </span>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: P.muted, lineHeight: 1.7, margin: 0 }}>
                  {ref}
                </p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={{ height: "1px", background: P.rule, margin: "52px 0 24px" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.muted, fontWeight: 300, margin: 0 }}>
              © 2026 Priyanka Sahni · <a href="https://meetaura.in" target="_blank" rel="noopener noreferrer" style={{ color: P.gold, textDecoration: "none" }}>meetaura.in</a>
            </p>
            <Link href="/">
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: P.gold, letterSpacing: "0.15em", cursor: "pointer", textDecoration: "none" }}>
                ← Back to site
              </span>
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
