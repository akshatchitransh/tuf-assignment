import { motion } from 'framer-motion';

export default function DayCell({ cell, state, onClick, onMouseEnter }) {
  const { day, key, holiday, isToday } = cell;
  const { isStart, isEnd, inRange, isHoverPreview, hasNote } = state || {};

  if (!day) {
    return <div className="aspect-square" />;
  }

  const isSelected = isStart || isEnd;
  const isRangeEdge = isStart || isEnd;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: isSelected ? 1 : 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28, opacity: { duration: 0.15 } }}
      onClick={() => onClick(day)}
      onMouseEnter={() => onMouseEnter(day)}
      className={`
        relative aspect-square flex flex-col items-center justify-center rounded-xl
        text-sm font-body font-medium cursor-pointer select-none
        transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-accent
        ${isStart
          ? 'bg-accent text-white shadow-md'
          : isEnd
          ? 'bg-accent-light text-ink shadow-md ring-2 ring-accent ring-offset-1'
          : inRange
          ? 'bg-range text-ink'
          : isHoverPreview
          ? 'bg-range/60 text-ink'
          : isToday
          ? 'ring-2 ring-today text-today font-semibold bg-green-50'
          : 'text-ink hover:bg-paper/80'
        }
      `}
      style={{
        // Extend range bg to connect adjacent cells
        borderRadius: inRange
          ? '0'
          : isRangeEdge && inRange
          ? '12px'
          : '12px',
      }}
      aria-label={`${day}${holiday ? `, ${holiday}` : ''}`}
    >
      {/* Day number */}
      <span className="relative z-10 text-[13px] lg:text-sm leading-none">{day}</span>

      {/* Today dot */}
      {isToday && !isSelected && (
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-today" />
      )}

      {/* Holiday dot */}
      {holiday && (
        <span
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : '#c1403c' }}
          title={holiday}
        />
      )}

      {/* Note indicator */}
      {hasNote && !isSelected && (
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent opacity-70" />
      )}
    </motion.button>
  );
}