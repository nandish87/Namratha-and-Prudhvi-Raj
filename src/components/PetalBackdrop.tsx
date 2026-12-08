import React from 'react';

const PETALS = [
  { left: '6%', delay: '0s', duration: '12s', size: 13, color: '#E8C5D0' },
  { left: '16%', delay: '3.2s', duration: '15s', size: 10, color: '#F0D5DC' },
  { left: '28%', delay: '1.5s', duration: '13.5s', size: 14, color: '#DFB6C4' },
  { left: '42%', delay: '5.5s', duration: '16s', size: 11, color: '#EED6DD' },
  { left: '57%', delay: '2.1s', duration: '14s', size: 13, color: '#E4C0CC' },
  { left: '71%', delay: '6.4s', duration: '12.5s', size: 10, color: '#F2DCE2' },
  { left: '84%', delay: '0.8s', duration: '15.5s', size: 14, color: '#DFB6C4' },
  { left: '93%', delay: '4.1s', duration: '13s', size: 11, color: '#E8C5D0' },
];

export const PetalBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="petal-fall absolute -top-6 block rounded-tl-[85%] rounded-br-[85%] rounded-tr-[15%] rounded-bl-[15%] shadow-[0_2px_6px_rgba(140,80,95,0.12)]"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            background: `linear-gradient(135deg, ${petal.color}, #FFF6F8)`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
};
