import React from "react";
import { motion } from "framer-motion";

interface BenchSceneProps {
  activeObject: string | null;
  onObjectClick: (id: string) => void;
}

export default function BenchScene({ activeObject, onObjectClick }: BenchSceneProps) {
  const isDimmed = activeObject !== null;

  return (
    <motion.div
      className="absolute inset-0 w-full h-full"
      animate={{ opacity: isDimmed ? 0.6 : 1, filter: isDimmed ? "brightness(0.7) blur(2px)" : "brightness(1) blur(0px)" }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/wood-pattern.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background pointer-events-none" />

      <div className="relative w-full h-full">
        <BenchItem id="map" x={10} y={15} delay={0.1} label="Routes" onClick={() => onObjectClick("map")}>
          <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="200" height="150" fill="#E8DCC4" rx="4" />
            <path d="M40 70 Q 100 20 160 60" stroke="#8B0000" strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <circle cx="40" cy="70" r="4" fill="#8B0000" />
            <circle cx="160" cy="60" r="4" fill="#8B0000" />
            <circle cx="100" cy="40" r="4" fill="#8B0000" />
          </svg>
        </BenchItem>

        <BenchItem id="notebook" x={30} y={45} delay={0.2} label="Vol. IV" onClick={() => onObjectClick("notebook")}>
          <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="120" height="160" fill="#2C3E50" rx="4" />
            <rect x="10" y="10" width="100" height="140" fill="#ECF0F1" rx="2" />
            <line x1="20" y1="40" x2="100" y2="40" stroke="#BDC3C7" strokeWidth="1" />
            <line x1="20" y1="55" x2="100" y2="55" stroke="#BDC3C7" strokeWidth="1" />
            <line x1="20" y1="70" x2="100" y2="70" stroke="#BDC3C7" strokeWidth="1" />
            <line x1="20" y1="85" x2="80" y2="85" stroke="#BDC3C7" strokeWidth="1" />
            <text x="20" y="30" fill="#2C3E50" fontSize="10" fontFamily="serif">Lab Notes</text>
          </svg>
        </BenchItem>

        <BenchItem id="dropper" x={65} y={20} delay={0.3} label="Formula" onClick={() => onObjectClick("dropper")}>
          <svg width="60" height="180" viewBox="0 0 60 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="0" width="20" height="80" rx="10" fill="#95A5A6" />
            <path d="M10 80 Q5 120 30 160 Q55 120 50 80 Z" fill="#3498DB" fillOpacity="0.7" />
            <path d="M10 80 Q5 120 30 160 Q55 120 50 80 Z" stroke="#2980B9" strokeWidth="2" fill="none" />
          </svg>
        </BenchItem>

        <BenchItem id="petri" x={55} y={55} delay={0.4} label="Culture" onClick={() => onObjectClick("petri")}>
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="80" cy="80" r="75" fill="#F0F4F8" stroke="#CBD5E0" strokeWidth="2" />
            <circle cx="80" cy="80" r="60" fill="none" stroke="#CBD5E0" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="60" cy="70" r="15" fill="#68D391" fillOpacity="0.6" />
            <circle cx="95" cy="90" r="20" fill="#FC8181" fillOpacity="0.5" />
            <circle cx="75" cy="100" r="10" fill="#F6AD55" fillOpacity="0.7" />
          </svg>
        </BenchItem>

        <BenchItem id="portrait" x={20} y={70} delay={0.5} label="Origins" onClick={() => onObjectClick("portrait")}>
          <svg width="100" height="130" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="130" fill="#F5E6D3" rx="2" />
            <rect x="5" y="5" width="90" height="120" fill="none" stroke="#C4A882" strokeWidth="2" />
            <circle cx="50" cy="45" r="22" fill="#D4A574" />
            <path d="M15 120 Q50 85 85 120" fill="#8B6914" />
          </svg>
        </BenchItem>

        <BenchItem id="flask" x={80} y={70} delay={0.6} label="Aura" onClick={() => onObjectClick("flask")}>
          <svg width="100" height="160" viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M35 10 L35 70 L10 140 Q10 155 50 155 Q90 155 90 140 L65 70 L65 10 Z" fill="#9B59B6" fillOpacity="0.3" stroke="#8E44AD" strokeWidth="2" />
            <path d="M35 90 L10 140 Q10 155 50 155 Q90 155 90 140 L65 90 Z" fill="#9B59B6" fillOpacity="0.6" />
            <line x1="30" y1="10" x2="70" y2="10" stroke="#8E44AD" strokeWidth="3" />
          </svg>
        </BenchItem>

        <BenchItem id="microscope" x={45} y={35} delay={0.7} label="Observe" onClick={() => onObjectClick("microscope")}>
          <svg width="120" height="180" viewBox="0 0 120 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="0" width="40" height="10" rx="5" fill="#5D6D7E" />
            <rect x="50" y="10" width="20" height="80" rx="5" fill="#7F8C8D" />
            <ellipse cx="60" cy="95" rx="15" ry="8" fill="#95A5A6" />
            <path d="M40 100 L30 150 L90 150 L80 100 Z" fill="#BDC3C7" />
            <rect x="20" y="150" width="80" height="10" rx="5" fill="#95A5A6" />
            <circle cx="60" cy="90" r="12" fill="#3498DB" fillOpacity="0.5" stroke="#2980B9" strokeWidth="1" />
          </svg>
        </BenchItem>

        <BenchItem id="notes" x={75} y={40} delay={0.8} label="Current" onClick={() => onObjectClick("notes")}>
          <svg width="140" height="100" viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="140" height="100" fill="#FFFDE7" rx="2" />
            <line x1="10" y1="25" x2="130" y2="25" stroke="#FDD835" strokeWidth="1" />
            <line x1="10" y1="40" x2="130" y2="40" stroke="#FDD835" strokeWidth="1" />
            <line x1="10" y1="55" x2="130" y2="55" stroke="#FDD835" strokeWidth="1" />
            <line x1="10" y1="70" x2="100" y2="70" stroke="#FDD835" strokeWidth="1" />
            <text x="10" y="18" fill="#F57F17" fontSize="11" fontFamily="serif" fontStyle="italic">To do:</text>
          </svg>
        </BenchItem>
      </div>
    </motion.div>
  );
}

function BenchItem({ id, x, y, delay, label, children, onClick }: {
  id: string; x: number; y: number; delay: number; label: string; children: React.ReactNode; onClick: () => void;
}) {
  return (
    <motion.div
      className="absolute cursor-pointer group flex flex-col items-center justify-center"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, type: "spring" }}
      whileHover={{ y: -5, scale: 1.05 }}
      onClick={onClick}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {children}
      </div>
      <div className="mt-4 px-3 py-1 bg-card/90 border border-muted-foreground/30 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rotate-[-2deg]">
        <span className="font-serif italic text-sm text-card-foreground">{label}</span>
      </div>
    </motion.div>
  );
}
