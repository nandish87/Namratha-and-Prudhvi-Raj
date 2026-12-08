import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CalendarPlus, Check, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { PeonyCorner } from './SacredMotifs';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: 'upcoming' | 'today' | 'past';
}

function getCountdown(): TimeLeft {
  const target = new Date(weddingData.weddingDate.isoTarget).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    const endOfDay = new Date(weddingData.weddingDate.isoEnd).getTime();
    if (now <= endOfDay) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'today' };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'past' };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    status: 'upcoming',
  };
}

export const PullToRevealScroll: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);
  const [countdown, setCountdown] = useState<TimeLeft>(getCountdown);

  const dragY = useMotionValue(0);
  const scrollHeight = useTransform(dragY, [0, 140], [34, 285]);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#C49A45', '#E8CF8E', '#8B2E3C', '#E8C5D0', '#FFF8F0'],
    });
  };

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Namratha Weds Prudhvi Raj//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      'UID:namratha-prudhvi-20261223@wedding',
      'DTSTAMP:20261208T100000Z',
      'DTSTART:20261223T040000Z',
      'DTEND:20261223T073000Z',
      'SUMMARY:Wedding: Namratha (Anitha) & J. Prudhvi Raj',
      `LOCATION:${weddingData.venue.fullAddress}`,
      `DESCRIPTION:${weddingData.blessing} - Invited by ${weddingData.hosts.names}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Namratha-weds-Prudhvi-Raj.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCalendarAdded(true);
    setTimeout(() => setCalendarAdded(false), 3000);
  };

  return (
    <section
      id="save-the-date"
      className="relative py-12 px-4 sm:px-6 flex flex-col items-center text-center"
    >
      <p className="font-display text-[11px] tracking-[0.28em] text-[#8F6A24] uppercase">
        Save The Date
      </p>
      <h2 className="mt-1 font-serif-body text-4xl sm:text-5xl text-[#5A1E2B] font-semibold">
        Pull to Reveal
      </h2>

      {/* Interactive Golden Scroll */}
      <div className="relative mt-8 w-full max-w-[390px] flex flex-col items-center select-none">
        {/* Top Wooden/Golden Rod */}
        <div className="relative z-20 flex items-center w-full justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F3DC9B] via-[#C49A45] to-[#7D5A1B] shadow-md border border-[#9E7830]" />
          <div className="h-3.5 flex-1 bg-gradient-to-b from-[#F5E0A3] via-[#C89F49] to-[#8F6A24] shadow-md border-y border-[#9E7830]/60" />
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F3DC9B] via-[#C49A45] to-[#7D5A1B] shadow-md border border-[#9E7830]" />
        </div>

        {/* Unrolling Parchment Body */}
        <motion.div
          animate={revealed ? { height: 300 } : undefined}
          style={!revealed ? { height: scrollHeight } : undefined}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          className="relative z-10 w-[90%] overflow-hidden bg-gradient-to-b from-[#FAF3E6] via-[#FFFDF9] to-[#F7ECE0] border-x border-[#C49A45]/45 shadow-[0_18px_45px_rgba(90,30,43,0.12)]"
        >
          <PeonyCorner className="w-20 h-20 -top-2 -left-2 absolute opacity-75 pointer-events-none" />
          <PeonyCorner
            flip
            className="w-20 h-20 -top-2 -right-2 absolute opacity-75 pointer-events-none"
          />

          <div className="px-6 py-7 flex flex-col items-center justify-center h-[300px]">
            <p className="font-display text-[11px] tracking-[0.26em] text-[#8F6A24] uppercase">
              {weddingData.weddingDate.dayName}
            </p>
            <p className="font-serif-body text-7xl sm:text-8xl font-bold leading-none text-[#5A1E2B] my-1">
              {weddingData.weddingDate.dayNumber}
            </p>
            <p className="font-serif-body text-2xl sm:text-3xl text-[#7A2838] italic">
              {weddingData.weddingDate.monthYear}
            </p>
            <div className="w-16 h-px bg-[#C49A45]/50 my-3" />
            <p className="font-serif-body text-sm sm:text-base text-[#4A3236] font-medium">
              {weddingData.venue.name}
            </p>
            <p className="font-serif-body text-xs sm:text-sm text-[#7A5E62]">
              {weddingData.venue.shortArea}, Madanapalle
            </p>
          </div>
        </motion.div>

        {/* Bottom Rod + Draggable Tassel */}
        <motion.div
          drag={!revealed ? 'y' : false}
          dragConstraints={{ top: 0, bottom: 130 }}
          dragElastic={0.12}
          style={!revealed ? { y: dragY } : { y: 0 }}
          onDrag={(_, info) => {
            if (info.offset.y > 70) {
              triggerReveal();
            }
          }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 45) {
              triggerReveal();
            }
          }}
          onClick={triggerReveal}
          className="relative z-20 w-full flex flex-col items-center cursor-grab active:cursor-grabbing"
        >
          {/* Bottom Rod */}
          <div className="flex items-center w-full justify-center">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F3DC9B] via-[#C49A45] to-[#7D5A1B] shadow-md border border-[#9E7830]" />
            <div className="h-3 flex-1 bg-gradient-to-b from-[#F5E0A3] via-[#C89F49] to-[#8F6A24] shadow-md border-y border-[#9E7830]/60" />
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F3DC9B] via-[#C49A45] to-[#7D5A1B] shadow-md border border-[#9E7830]" />
          </div>

          {/* Hanging Crimson & Gold Tassel */}
          <motion.div
            animate={!revealed ? { y: [0, 5, 0] } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="flex flex-col items-center group"
          >
            <div className="w-0.5 h-5 bg-[#8F6A24]" />
            <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#9E2A3B] to-[#5A1E2B] border border-[#E8CF8E] shadow" />
            <div className="w-2.5 h-2 bg-[#C49A45] rounded-sm mt-0.5" />
            <div className="flex gap-0.5 mt-0.5">
              {[...Array(7)].map((_, idx) => (
                <span
                  key={idx}
                  className="w-[2.5px] h-7 rounded-b-full bg-gradient-to-b from-[#8B2E3C] to-[#5A1E2B]"
                />
              ))}
            </div>
            {!revealed && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FAF6EF] px-3.5 py-1 border border-[#C49A45]/45 text-[11px] font-medium text-[#6D1F2D] shadow-sm group-hover:bg-white transition">
                <Sparkles className="w-3 h-3 text-[#C49A45]" />
                Drag or Tap Tassel
              </span>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Revealed Status + Countdown + Add to Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-8 w-full max-w-[460px] flex flex-col items-center"
      >
        <p className="font-serif-body italic text-base sm:text-lg text-[#5C4448]">
          {revealed
            ? `See you on ${weddingData.weddingDate.fullDisplay}`
            : `Pull the tassel above to unroll our Wedding Date`}
        </p>

        {/* Live Countdown */}
        {countdown.status === 'upcoming' ? (
          <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-sm">
            {[
              { label: 'DAYS', value: countdown.days },
              { label: 'HRS', value: countdown.hours },
              { label: 'MIN', value: countdown.minutes },
              { label: 'SEC', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#FCF9F4] border border-[#C49A45]/35 py-3 px-2 shadow-[0_6px_18px_rgba(90,30,43,0.06)]"
              >
                <p className="font-serif-body text-2xl sm:text-3xl font-bold text-[#5A1E2B]">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-display text-[9px] tracking-[0.2em] text-[#8F6A24] mt-0.5">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl bg-[#FCF9F4] border border-[#C49A45]/45 px-6 py-3 shadow-sm">
            <p className="font-display text-xs tracking-[0.2em] text-[#7A2838] uppercase">
              {countdown.status === 'today'
                ? 'Today is the Auspicious Wedding Day!'
                : 'Blessed & Happily Celebrated'}
            </p>
          </div>
        )}

        {/* Add to Calendar Button */}
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-[#C49A45]/60 bg-[#FCF9F4] px-6 py-3 font-display text-xs tracking-[0.18em] text-[#5A1E2B] uppercase shadow-sm transition hover:bg-[#5A1E2B] hover:text-[#FAF3E6] hover:border-[#5A1E2B] cursor-pointer"
        >
          {calendarAdded ? (
            <>
              <Check className="w-4 h-4 text-emerald-700" />
              Calendar Invite Downloaded
            </>
          ) : (
            <>
              <CalendarPlus className="w-4 h-4 text-[#8F6A24]" />
              Add to Calendar
            </>
          )}
        </button>
      </motion.div>
    </section>
  );
};
