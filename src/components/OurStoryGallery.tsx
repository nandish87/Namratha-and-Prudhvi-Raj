import React, { useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const OurStoryGallery: React.FC = () => {
  const moments = weddingData.storyMoments;
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + moments.length) % moments.length);
  const next = () => setActive((i) => (i + 1) % moments.length);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -45) next();
    else if (info.offset.x > 45) prev();
  };

  return (
    <section className="relative py-12 px-4 overflow-hidden">
      <div className="max-w-xl mx-auto text-center">
        <p className="font-display text-[11px] tracking-[0.26em] text-[#8F6A24] uppercase">
          Sacred Journey
        </p>
        <h2 className="mt-1 font-serif-body text-4xl sm:text-5xl text-[#5A1E2B] font-semibold">
          Our Story
        </h2>
      </div>

      {/* Arched Card Stack */}
      <div className="relative mt-8 mx-auto max-w-[560px] h-[380px] flex items-center justify-center select-none">
        {moments.map((moment, idx) => {
          let offset = idx - active;
          if (offset > moments.length / 2) offset -= moments.length;
          if (offset < -moments.length / 2) offset += moments.length;

          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <motion.div
              key={moment.id}
              drag={isCenter ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={isCenter ? handleDragEnd : undefined}
              onClick={() => {
                if (!isCenter && isVisible) setActive(idx);
              }}
              animate={{
                x: isVisible ? offset * 124 : offset * 170,
                scale: isCenter ? 1 : isVisible ? 0.84 : 0.72,
                rotate: isVisible ? offset * 4 : 0,
                opacity: isCenter ? 1 : isVisible ? 0.7 : 0,
                zIndex: isCenter ? 20 : isVisible ? 10 : 1,
              }}
              transition={{ type: 'spring', stiffness: 250, damping: 24 }}
              style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
              className={`absolute w-[250px] sm:w-[275px] h-[340px] rounded-t-[165px] rounded-b-[24px] p-2.5 bg-[#FCF9F4] border border-[#C49A45]/55 shadow-[0_22px_50px_rgba(70,30,40,0.18)] ${
                isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              }`}
            >
              <div className="relative w-full h-full overflow-hidden rounded-t-[155px] rounded-b-[16px] bg-gradient-to-b from-[#F4EAE0] to-[#E6D6C8]">
                <img
                  src={moment.image}
                  alt={moment.caption}
                  style={{ objectPosition: moment.objectPosition ?? 'center center' }}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B121B]/65 via-transparent to-transparent" />

                {/* Floating Caption Pill */}
                <div className="absolute bottom-3 inset-x-3 rounded-xl bg-[#FAF6EF]/92 backdrop-blur-sm px-3 py-2 text-center border border-[#C49A45]/35 shadow-sm">
                  <p className="font-serif-body text-base font-bold text-[#5A1E2B] flex items-center justify-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#9E2A3B] fill-[#9E2A3B]/20" />
                    {moment.caption}
                  </p>
                  <p className="text-[10px] text-[#6A5255] truncate">
                    {moment.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="mt-3 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous moment"
            className="w-8 h-8 rounded-full border border-[#C49A45]/45 bg-[#FCF9F4] text-[#5A1E2B] flex items-center justify-center hover:bg-[#5A1E2B] hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {moments.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`View ${m.caption}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === active ? 'w-5 bg-[#6D1F2D]' : 'w-2 bg-[#C49A45]/40'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next moment"
            className="w-8 h-8 rounded-full border border-[#C49A45]/45 bg-[#FCF9F4] text-[#5A1E2B] flex items-center justify-center hover:bg-[#5A1E2B] hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <p className="font-display text-[10px] tracking-[0.24em] text-[#8F6A24] uppercase">
          &lsaquo; Swipe To See More &rsaquo;
        </p>
      </div>
    </section>
  );
};
