import { motion } from 'framer-motion';
import { MONTHS, MONTH_IMAGES } from '../utils/dateUtils';

const SEASONAL_COLORS = [
  '#b8d4e8', // Jan - cool blue
  '#e8d4c8', // Feb - rose blush
  '#c8e8c0', // Mar - spring green
  '#e8e0b0', // Apr - warm yellow
  '#b0d8b0', // May - meadow
  '#b0d0e8', // Jun - sky
  '#e8d8a0', // Jul - golden
  '#e8c898', // Aug - amber
  '#d8c0a0', // Sep - harvest
  '#e0a888', // Oct - rust
  '#c8b8a0', // Nov - taupe
  '#b8c8d8', // Dec - winter
];

export default function Header({ month, year, onPrevMonth, onNextMonth, onToday }) {
  const imgData = MONTH_IMAGES[month];
  const accentColor = SEASONAL_COLORS[month];

  return (
    <div className="relative flex flex-col h-full min-h-[260px] lg:min-h-full overflow-hidden rounded-2xl lg:rounded-none lg:rounded-l-3xl">
      {/* Hero Image */}
      <motion.div
        key={month}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${imgData.url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.72) 100%)`,
        }}
      />

      {/* Accent color stripe at top */}
      <motion.div
        key={`stripe-${month}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 h-1 origin-left"
        style={{ backgroundColor: accentColor }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6 lg:p-8 text-white">
        {/* Top: Brand */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase opacity-70 mb-1">
              Wall Calendar
            </p>
            <p
              className="font-mono text-xs tracking-widest opacity-50"
              style={{ color: accentColor }}
            >
              ── {year} ──
            </p>
          </div>

          {/* Today button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToday}
            className="text-xs font-body font-medium px-3 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            Today
          </motion.button>
        </div>

        {/* Bottom: Month name + nav */}
        <div>
          <motion.p
            key={`label-${month}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-50 mb-2"
          >
            {imgData.label}
          </motion.p>

          <div className="flex items-end justify-between">
            <motion.h1
              key={`month-${month}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="font-display text-5xl lg:text-6xl font-bold leading-none"
              style={{ textShadow: '0 2px 16px rgba(0,0,0,0.4)' }}
            >
              {MONTHS[month]}
            </motion.h1>

            {/* Navigation arrows */}
            <div className="flex gap-2 mb-1">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.25)' }}
                whileTap={{ scale: 0.9 }}
                onClick={onPrevMonth}
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center text-lg transition-colors"
                aria-label="Previous month"
              >
                ‹
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.25)' }}
                whileTap={{ scale: 0.9 }}
                onClick={onNextMonth}
                className="w-9 h-9 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center text-lg transition-colors"
                aria-label="Next month"
              >
                ›
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}