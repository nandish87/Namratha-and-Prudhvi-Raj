import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const HowToReach: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(weddingData.venue.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = weddingData.venue.fullAddress;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="relative py-12 px-4 sm:px-6 flex flex-col items-center text-center">
      <p className="font-display text-[11px] tracking-[0.26em] text-[#8F6A24] uppercase">
        Location
      </p>
      <h2 className="mt-1 font-serif-body text-4xl sm:text-5xl text-[#5A1E2B] font-semibold">
        How to Reach
      </h2>

      {/* Illustrated Map Card matching the Sample Video */}
      <motion.a
        href={weddingData.venue.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -3 }}
        className="group relative mt-7 w-full max-w-[460px] h-[195px] rounded-[24px] overflow-hidden border border-[#C49A45]/45 bg-[#EFE6D8] shadow-[0_18px_45px_rgba(90,30,43,0.12)] block text-left"
      >
        {/* Stylized Map Roads & Landmarks SVG */}
        <svg
          viewBox="0 0 460 195"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect width="460" height="195" fill="#EFE6D8" />
          {/* Soft green parks */}
          <ellipse cx="92" cy="52" rx="68" ry="38" fill="#DCE4D4" opacity="0.7" />
          <ellipse cx="380" cy="148" rx="72" ry="44" fill="#DCE4D4" opacity="0.6" />
          {/* Subtle roads */}
          <path d="M-10 130 Q140 120 260 148 T470 115" stroke="#FAF6EE" strokeWidth="10" />
          <path d="M165 -10 Q180 95 215 205" stroke="#FAF6EE" strokeWidth="8" />
          <path d="M310 -10 Q325 80 355 205" stroke="#FAF6EE" strokeWidth="7" />
          {/* Ring Road Circle */}
          <circle cx="242" cy="112" r="22" stroke="#FAF6EE" strokeWidth="7" fill="#E6DAC9" />
          <text x="58" y="46" fill="#9E8B78" fontSize="9" fontWeight="600" letterSpacing="2">
            MAYABAZAAR
          </text>
          <text x="195" y="156" fill="#9E8B78" fontSize="9" fontWeight="600" letterSpacing="1.8">
            RING ROAD CIRCLE
          </text>
          <text x="328" y="40" fill="#9E8B78" fontSize="9" fontWeight="600" letterSpacing="1.8">
            N.G. PALLI
          </text>
          {/* Dashed Journey Path */}
          <path
            d="M110 115 Q190 70 250 96 T360 72"
            stroke="#5A1E2B"
            strokeWidth="2.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <circle cx="110" cy="115" r="5" fill="#8F6A24" />
        </svg>

        {/* Destination Pin */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute right-[18%] top-[22%] flex items-center justify-center"
        >
          <div className="w-10 h-10 rounded-full bg-[#6D1F2D] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(109,31,45,0.4)] border-2 border-[#FAF6EF]">
            <MapPin className="w-5 h-5" />
          </div>
        </motion.div>

        {/* Floating Venue Badge */}
        <div className="absolute left-4 bottom-4 rounded-xl bg-[#FAF6EF]/95 backdrop-blur-sm px-3.5 py-2.5 border border-[#C49A45]/40 shadow-md max-w-[235px]">
          <p className="font-serif-body text-sm font-bold text-[#5A1E2B] leading-tight">
            {weddingData.venue.name}
          </p>
          <p className="text-[11px] text-[#7A5E62] mt-0.5 group-hover:text-[#5A1E2B] transition">
            Tap to open in Maps &rarr;
          </p>
        </div>
      </motion.a>

      {/* Full Address & Action Buttons */}
      <div className="mt-6 max-w-md">
        <h3 className="font-serif-body text-2xl sm:text-3xl font-semibold text-[#3B1E24]">
          {weddingData.venue.name}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#6A5255]">
          {weddingData.venue.shortArea}, {weddingData.venue.city}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <a
          href={weddingData.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#6D1F2D] px-6 py-3 font-display text-xs tracking-[0.18em] text-[#FAF3E6] uppercase shadow-[0_8px_22px_rgba(109,31,45,0.28)] transition hover:bg-[#5A1E2B]"
        >
          <Navigation className="w-3.5 h-3.5 text-[#E8CF8E]" />
          Get Directions
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-[#C49A45]/60 bg-[#FCF9F4] px-5 py-3 font-display text-xs tracking-[0.18em] text-[#5A1E2B] uppercase shadow-sm transition hover:bg-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              Address Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#8F6A24]" />
              Copy Address
            </>
          )}
        </button>
      </div>
    </section>
  );
};
