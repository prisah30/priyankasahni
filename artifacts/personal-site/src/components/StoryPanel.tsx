import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface StoryPanelProps {
  activeObject: string | null;
  onClose: () => void;
}

const stories: Record<string, { title: string; content: React.ReactNode }> = {
  map: {
    title: "Journey",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(-1deg)" }}>
          "Every move was for education, for growth, for proving that someone like me belongs in the rooms I walked into."
        </p>
        <p>The pins stretch from India to the UK, and finally to the US. It wasn't just a change in geography; it was a constant translation of self.</p>
        <p>I learned early that to be taken seriously, I had to work twice as hard. My passport is filled with stamps, but my notebooks are filled with the real miles traveled.</p>
      </div>
    ),
  },
  notebook: {
    title: "The Scientist",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(1deg)" }}>
          "I chose science because bodies are honest. They do not lie. I wanted to understand the truth underneath the symptoms."
        </p>
        <p>Years spent in R&D across biotech and pharma. I stared through microscopes looking for answers that the world wasn't ready to give women.</p>
        <p>The lab was my sanctuary. It was the one place where variables could be isolated, where curiosity was rewarded with empirical truth.</p>
      </div>
    ),
  },
  dropper: {
    title: "Formulation",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(-2deg)" }}>Bridging science and beauty.</p>
        <p>Co-founding a skincare brand in San Francisco while still working full-time as a scientist. It was born from a desire to apply rigorous scientific method to something deeply personal.</p>
        <p>Skin is our largest organ, our first interface with the world. It deserves better than marketing fluff; it deserves biology.</p>
      </div>
    ),
  },
  petri: {
    title: "The Patient",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(1deg)" }}>
          "I have been a patient longer than I have been a patient's doctor. My body has been the lab."
        </p>
        <p>Thyroid disease. Autoimmune psoriasis. PCOS. Infertility. The medical system sees these as discrete codes on a chart. I lived them as a cascading system failure.</p>
        <p>When the experts couldn't connect the dots, I had to become the lead investigator of my own biology.</p>
      </div>
    ),
  },
  portrait: {
    title: "Origins",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(-1deg)" }}>
          "I needed to prove I was worth the space I took up. That drive never left."
        </p>
        <p>The middle child. The one who had to be louder, smarter, and more present just to be seen. That early conditioning is a fire that never quite burns out.</p>
        <p>Every achievement since has been a conversation with that younger self, proving that she deserves to be here.</p>
      </div>
    ),
  },
  flask: {
    title: "Aura",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(2deg)" }}>
          "I am building Aura because I have a daughter. I want her to walk into a doctor's office and be heard on the first visit. I want her to know her own body before anyone tells her something is wrong. Every woman deserves to be visible to herself."
        </p>
        <p>This is the culmination of everything. The science, the pain, the curiosity, the drive. Aura isn't just a company; it's a structural correction to a broken system.</p>
        <p>We are giving women the insights into their own brain and body so they are never invisible to themselves again.</p>
      </div>
    ),
  },
  microscope: {
    title: "Observation",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(-1deg)" }}>Looking closer at systems.</p>
        <p>Biology, society, emotion. They are all interconnected systems. The microscope is a reminder to always look closer, to question the surface level presentation.</p>
      </div>
    ),
  },
  notes: {
    title: "The Work",
    content: (
      <div className="space-y-6">
        <p className="text-xl font-serif italic text-primary/80" style={{ transform: "rotate(1deg)" }}>Building at the intersection.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Fundraising for Aura</li>
          <li>Researching new biomarker tracking methods</li>
          <li>Hiring a team that believes in the mission</li>
          <li>Remembering to breathe</li>
        </ul>
      </div>
    ),
  },
};

export default function StoryPanel({ activeObject, onClose }: StoryPanelProps) {
  const story = activeObject ? stories[activeObject] : null;

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed top-0 right-0 w-full md:w-[500px] h-full z-50 bg-card border-l-4 border-border shadow-2xl overflow-y-auto"
        >
          <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/old-wall.png')" }} />
          <div className="relative p-8 md:p-12 min-h-full flex flex-col">
            <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 transition-colors text-card-foreground">
              <X className="w-6 h-6" />
            </button>
            <div className="mt-12 flex-grow">
              <h2 className="text-4xl font-serif text-card-foreground mb-8 pb-4 border-b border-border/50">
                {story.title}
              </h2>
              <div className="prose prose-lg prose-stone max-w-none text-card-foreground/90 font-serif leading-relaxed">
                {story.content}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
