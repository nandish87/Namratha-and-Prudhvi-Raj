import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GaneshaDoorMotif, PeonyCorner } from './SacredMotifs';
import { weddingData } from '../data/weddingData';

interface EnvelopeDoorIntroProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const EnvelopeDoorIntro: React.FC<EnvelopeDoorIntroProps> = ({
  isOpen,
  onOpen,
}) => {
  const [animating, setAnimating] = useState(false);

  const handleTrigger = () => {
    if (animating || isOpen) return;
    setAnimating(true);
    setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="door-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          onClick={handleTrigger}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#ECE6DC] cursor-pointer select-none"
          style={{ perspective: 1400 }}
        >
          {/* Ambient soft halo */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,250,242,0.95)_0%,rgba(227,219,206,0.9)_100%)]" />

          {/* Card container */}
          <div className="relative w-[min(92vw,420px)] h-[min(86vh,660px)] rounded-[28px] shadow-[0_30px_80px_rgba(65,30,38,0.22)] overflow-hidden border border-[#D4BC8B]/60 bg-[#F8F3EC]">
            {/* Inner glow revealed as doors part */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center bg-gradient-to-b from-[#FFFDF9] via-[#FAF2E8] to-[#F3E7D8]">
              <p className="font-display text-[10px] tracking-[0.28em] text-[#8F6A24] uppercase mb-2">
                {weddingData.blessing}
              </p>
              <p className="font-script text-4xl text-[#5A1E2B]">
                {weddingData.bride.name}
              </p>
              <span className="font-serif-body italic text-lg text-[#9E7830] my-1">
                &amp;
              </span>
              <p className="font-script text-4xl text-[#5A1E2B]">
                {weddingData.groom.name}
              </p>
              <p className="mt-4 font-display text-xs tracking-[0.22em] text-[#6D3B46]">
                23 · DEC · 2026
              </p>
            </div>

            {/* Left Door */}
            <motion.div
              animate={
                animating
                  ? { rotateY: -108, opacity: 0.25 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
              className="absolute inset-y-0 left-0 w-1/2 sage-damask-border border-r border-[#C49A45]/45 shadow-inner overflow-hidden"
            >
              <PeonyCorner className="w-28 h-28 -top-3 -left-3 absolute opacity-85" />
              <div className="absolute inset-3 border border-[#C49A45]/35 rounded-l-[20px] pointer-events-none" />
              <div className="absolute inset-5 border border-[#C49A45]/20 rounded-l-[16px] pointer-events-none" />
              <PeonyCorner
                className="w-24 h-24 -bottom-3 -left-3 absolute opacity-70 -rotate-90"
              />
            </motion.div>

            {/* Right Door */}
            <motion.div
              animate={
                animating
                  ? { rotateY: 108, opacity: 0.25 }
                  : { rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
              className="absolute inset-y-0 right-0 w-1/2 sage-damask-border border-l border-[#C49A45]/45 shadow-inner overflow-hidden"
            >
              <PeonyCorner
                flip
                className="w-28 h-28 -top-3 -right-3 absolute opacity-85"
              />
              <div className="absolute inset-3 border border-[#C49A45]/35 rounded-r-[20px] pointer-events-none" />
              <div className="absolute inset-5 border border-[#C49A45]/20 rounded-r-[16px] pointer-events-none" />
              <PeonyCorner
                flip
                className="w-24 h-24 -bottom-3 -right-3 absolute opacity-70 rotate-90"
              />
            </motion.div>

            {/* Center Wax Seal / Sacred Crest */}
            <motion.div
              animate={
                animating
                  ? { scale: 1.25, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
            >
              <div className="relative flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-[#FAF6EF]/95 border-2 border-[#C49A45]/75 shadow-[0_12px_35px_rgba(90,30,43,0.22)] flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-[#C49A45]/40 flex items-center justify-center">
                    <GaneshaDoorMotif className="w-16 h-16 text-[#7A2838]" />
                  </div>
                </div>

                <div className="mt-7 bg-[#FAF6EF]/90 backdrop-blur-sm px-6 py-3 rounded-full border border-[#C49A45]/45 shadow-sm text-center">
                  <p className="font-display text-[11px] tracking-[0.26em] text-[#5A1E2B] uppercase">
                    Shubha Vivaha Patrika
                  </p>
                </div>

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6D1F2D] text-[#FAF3E6] px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase shadow-[0_8px_24px_rgba(109,31,45,0.3)]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E8CF8E]" />
                  Tap to Open Invitation
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
