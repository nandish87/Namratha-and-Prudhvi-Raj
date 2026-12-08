import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import {
  OrnateDivider,
  PeonyCorner,
  WeddingProcessionMotif,
} from './SacredMotifs';

export const BlessingsAndRsvp: React.FC = () => {
  return (
    <section className="relative py-12 px-4 sm:px-6 flex flex-col items-center">
      {/* Awaiting Your Presence & With Best Compliments Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative w-full max-w-[540px] sage-damask-border p-3 sm:p-5 rounded-[30px] border border-[#C49A45]/40 shadow-[0_20px_60px_rgba(70,38,44,0.12)]"
      >
        <div className="relative overflow-hidden rounded-[22px] bg-[#FCF9F4] border border-[#C49A45]/45 px-6 sm:px-9 py-9 text-center">
          <PeonyCorner
            flip
            className="w-24 h-24 -top-3 -right-3 absolute opacity-85 pointer-events-none"
          />

          <div className="flex justify-center text-[#5A1E2B]/80 mb-3">
            <WeddingProcessionMotif className="w-60 sm:w-64 h-20" />
          </div>

          <p className="font-display text-[11px] tracking-[0.24em] text-[#8F6A24] uppercase font-semibold">
            Awaiting Your Presence
          </p>
          <p className="mt-2 font-serif-body text-base sm:text-lg font-semibold text-[#3B1E24]">
            {weddingData.awaitingPresence.parents}
          </p>
          <p className="mt-0.5 font-serif-body text-sm sm:text-base text-[#5C4448]">
            {weddingData.awaitingPresence.brothers}
          </p>

          <div className="flex justify-center my-5 text-[#C49A45]">
            <OrnateDivider className="w-40 h-5" />
          </div>

          <h3 className="font-script text-4xl text-[#5A1E2B]">
            With Best Compliments From
          </h3>
          <div className="mt-4 space-y-2.5">
            {weddingData.compliments.map((line, idx) => (
              <p
                key={idx}
                className="font-display text-[10px] sm:text-[11px] tracking-[0.12em] text-[#4C3236] leading-relaxed uppercase"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-14 pb-8 text-center space-y-2">
        <p className="font-script text-3xl text-[#5A1E2B]">
          Namratha &amp; Prudhvi Raj
        </p>
        <p className="font-display text-[10px] tracking-[0.24em] text-[#8F6A24] uppercase">
          23rd December 2026 • Madanapalle
        </p>
      </footer>
    </section>
  );
};
