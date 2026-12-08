import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import {
  OrnateDivider,
  PeonyCorner,
  VenkateswaraCrest,
} from './SacredMotifs';

export const HeroInvitationCard: React.FC = () => {
  return (
    <section className="relative pt-8 pb-12 px-4 sm:px-6 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative w-full max-w-[540px] sage-damask-border p-3 sm:p-5 rounded-[32px] shadow-[0_24px_70px_rgba(70,38,44,0.14)] border border-[#C49A45]/40"
      >
        {/* Inner Arched Cream Card */}
        <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[24px] bg-[#FCF9F4] border border-[#C49A45]/45 px-6 sm:px-10 pt-10 pb-8 text-center shadow-inner">
          {/* Corner Florals */}
          <PeonyCorner className="w-24 h-24 sm:w-28 sm:h-28 -top-3 -left-3 absolute opacity-85 pointer-events-none" />
          <PeonyCorner
            flip
            className="w-24 h-24 sm:w-28 sm:h-28 -top-3 -right-3 absolute opacity-85 pointer-events-none"
          />

          {/* Top Sacred Header */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative z-10 font-display text-[10px] sm:text-[11px] tracking-[0.2em] text-[#7A2838] font-semibold"
          >
            {weddingData.blessing}
          </motion.p>

          {/* Sri Venkateswara Swamy Emblem */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative z-10 flex justify-center my-4 text-[#8F6A24]"
          >
            <VenkateswaraCrest className="w-24 h-16" />
          </motion.div>

          {/* Hosts */}
          <div className="relative z-10 space-y-1">
            <h2 className="font-display text-xs sm:text-sm tracking-[0.12em] text-[#3B1E24] font-semibold uppercase">
              {weddingData.hosts.names}
            </h2>
            {weddingData.hosts.addressLines.map((line, i) => (
              <p
                key={i}
                className="font-serif-body text-xs sm:text-sm text-[#5C4448] tracking-wide"
              >
                {line}
              </p>
            ))}
          </div>

          <p className="relative z-10 mt-5 font-display text-[10px] sm:text-[11px] leading-relaxed tracking-[0.14em] text-[#6D3B46] uppercase max-w-md mx-auto">
            {weddingData.hosts.solicitation}
          </p>

          <div className="flex justify-center my-4 text-[#C49A45]">
            <OrnateDivider className="w-40 h-5" />
          </div>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="relative z-10 space-y-1.5"
          >
            <p className="font-display text-[11px] tracking-[0.18em] text-[#8F6A24] font-semibold uppercase">
              {weddingData.bride.honorific}
            </p>
            <h1 className="font-script text-5xl sm:text-[56px] leading-none text-[#5A1E2B] drop-shadow-[0_2px_4px_rgba(90,30,43,0.08)]">
              {weddingData.bride.name}{' '}
              <span className="text-4xl sm:text-[46px] text-[#7A2838]">
                {weddingData.bride.petName}
              </span>
            </h1>
            <p className="font-display text-[10px] tracking-[0.2em] text-[#7A5E62]">
              {weddingData.bride.qualification}
            </p>
            <p className="font-serif-body text-sm sm:text-[15px] text-[#4C3236] font-medium">
              {weddingData.bride.parents}
            </p>
          </motion.div>

          {/* WITH */}
          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C49A45]/50" />
            <span className="font-display text-xs tracking-[0.3em] text-[#9E7830] uppercase">
              With
            </span>
            <span className="h-px w-10 bg-[#C49A45]/50" />
          </div>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58 }}
            className="relative z-10 space-y-1.5"
          >
            <p className="font-display text-[11px] tracking-[0.18em] text-[#8F6A24] font-semibold uppercase">
              {weddingData.groom.honorific}
            </p>
            <h2 className="font-script text-5xl sm:text-[54px] leading-none text-[#5A1E2B] drop-shadow-[0_2px_4px_rgba(90,30,43,0.08)]">
              {weddingData.groom.name}
            </h2>
            <p className="font-display text-[10px] tracking-[0.2em] text-[#7A5E62]">
              {weddingData.groom.qualification}
            </p>
            <p className="font-serif-body text-sm sm:text-[15px] text-[#4C3236] font-medium">
              {weddingData.groom.parents}
            </p>
            <p className="font-serif-body text-xs sm:text-[13px] text-[#6A5255] max-w-sm mx-auto">
              {weddingData.groom.address}
            </p>
          </motion.div>

          {/* Scroll cue */}
          <motion.a
            href="#save-the-date"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="mt-8 inline-flex flex-col items-center gap-1 text-[#8F6A24] hover:text-[#5A1E2B] transition"
          >
            <span className="font-display text-[10px] tracking-[0.28em] uppercase">
              Scroll
            </span>
            <ChevronDown className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
