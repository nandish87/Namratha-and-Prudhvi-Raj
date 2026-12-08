import React, { useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Sun, Flame } from 'lucide-react';
import { weddingData, CeremonyEvent } from '../data/weddingData';

const EventBadge: React.FC<{ type: CeremonyEvent['badgeIcon']; isDark?: boolean }> = ({
  type,
  isDark = false,
}) => {
  const iconClass = `w-7 h-7 ${isDark ? 'text-[#F6DFA4]' : 'text-[#6D1F2D]'}`;
  const renderIcon = () => {
    switch (type) {
      case 'haldi':
        return <Sun className={iconClass} />;
      case 'reception':
        return <Sparkles className={iconClass} />;
      case 'muhurtham':
        return <Flame className={iconClass} />;
    }
  };

  return (
    <div
      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-inner border ${
        isDark
          ? 'bg-[#FFFDF9]/15 border-[#F6DFA4]/45'
          : 'bg-white/75 border-[#C49A45]/35'
      }`}
    >
      {renderIcon()}
    </div>
  );
};

export const WeddingFestivities: React.FC = () => {
  const events = weddingData.festivities;
  // Default focus on Muhurtham or first event; let's start at index 0 so guests swipe through in order
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + events.length) % events.length);
  const next = () => setActiveIndex((i) => (i + 1) % events.length);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      next();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      prev();
    }
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > events.length / 2) diff -= events.length;
    if (diff < -events.length / 2) diff += events.length;
    return diff;
  };

  return (
    <section className="relative py-14 px-4 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-display text-[11px] tracking-[0.26em] text-[#8F6A24] uppercase">
          Swipe Through The Celebrations
        </p>
        <h2 className="mt-1 font-serif-body text-4xl sm:text-5xl text-[#5A1E2B] font-semibold">
          Wedding Festivities
        </h2>
      </div>

      {/* 3D Stacked Card Carousel */}
      <div className="relative mt-10 mx-auto max-w-[680px] h-[410px] sm:h-[430px] flex items-center justify-center select-none">
        <AnimatePresence initial={false}>
          {events.map((event, idx) => {
            const offset = getRelativeOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;
            if (!isVisible) return null;

            const isDark = event.id === 'muhurtham';

            return (
              <motion.div
                key={event.id}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                initial={{
                  scale: 0.85,
                  opacity: 0,
                  x: offset * 140,
                }}
                animate={{
                  x: offset * 118,
                  scale: isCenter ? 1 : Math.abs(offset) === 1 ? 0.88 : 0.76,
                  rotate: offset * 3.5,
                  opacity: isCenter ? 1 : Math.abs(offset) === 1 ? 0.72 : 0.35,
                  zIndex: 20 - Math.abs(offset) * 5,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={`absolute w-[280px] sm:w-[310px] rounded-[28px] bg-gradient-to-b ${event.gradient} p-6 sm:p-7 shadow-[0_24px_50px_rgba(65,25,35,0.2)] border ${
                  isDark ? 'border-[#E8CF8E]/45' : 'border-white/75'
                } flex flex-col items-center text-center ${
                  isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                }`}
              >
                <EventBadge type={event.badgeIcon} isDark={isDark} />

                <p
                  className={`mt-4 font-display text-[10px] tracking-[0.22em] uppercase ${
                    isDark ? 'text-[#F3DC9B]' : 'text-[#6D3B46]'
                  }`}
                >
                  {event.dayLabel} • {event.timeLabel}
                </p>

                <h3
                  className={`mt-1.5 font-serif-body text-2xl sm:text-[26px] font-bold leading-tight ${event.accentText}`}
                >
                  {event.name}
                </h3>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? 'text-[#FCEFCF]/80' : 'text-[#5C4448]'
                  }`}
                >
                  {event.venue}
                </p>

                <p
                  className={`mt-3 text-xs leading-relaxed line-clamp-2 ${
                    isDark ? 'text-[#FAF3E6]/85' : 'text-[#4C3236]/90'
                  }`}
                >
                  {event.description}
                </p>

                {/* Dress Code Pill */}
                <div
                  className={`mt-5 w-full rounded-2xl p-3 flex items-center gap-3 text-left border ${
                    isDark
                      ? 'bg-[#2C0910]/45 border-[#E8CF8E]/30'
                      : 'bg-white/70 border-white/80'
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl shrink-0 border border-white/70 shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${event.swatchColors[0]}, ${event.swatchColors[1]})`,
                    }}
                  />
                  <div className="min-w-0">
                    <p
                      className={`font-display text-[9px] tracking-[0.2em] uppercase ${
                        isDark ? 'text-[#E8CF8E]' : 'text-[#8F6A24]'
                      }`}
                    >
                      Dress Code
                    </p>
                    <p
                      className={`text-xs font-semibold truncate ${
                        isDark ? 'text-[#FFF8EB]' : 'text-[#3B1E24]'
                      }`}
                    >
                      {event.dressCode}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Controls & Swipe Prompt */}
      <div className="mt-4 flex flex-col items-center gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous function"
            className="w-9 h-9 rounded-full border border-[#C49A45]/50 bg-[#FCF9F4] text-[#5A1E2B] flex items-center justify-center shadow-sm hover:bg-[#5A1E2B] hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {events.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                aria-label={`View ${ev.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#6D1F2D]'
                    : 'w-2 bg-[#C49A45]/40 hover:bg-[#C49A45]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next function"
            className="w-9 h-9 rounded-full border border-[#C49A45]/50 bg-[#FCF9F4] text-[#5A1E2B] flex items-center justify-center shadow-sm hover:bg-[#5A1E2B] hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="font-display text-[10px] tracking-[0.24em] text-[#8F6A24] uppercase">
          &lsaquo; Swipe To See Every Function &rsaquo;
        </p>
      </div>
    </section>
  );
};
