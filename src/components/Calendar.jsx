import { motion, AnimatePresence } from 'framer-motion';
import { DAYS_OF_WEEK } from '../utils/dateUtils';
import DayCell from './DayCell';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.012,
      delayChildren: 0.1,
    },
  },
};

export default function Calendar({
  cells,
  month,
  year,
  getDayState,
  handleDayClick,
  handleDayHover,
  onMouseLeave,
  selectionPhase,
  effectiveStart,
  effectiveEnd,
}) {
  return (
    <div className="flex flex-col">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS_OF_WEEK.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-mono tracking-wider uppercase text-muted py-2"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${year}-${month}`}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="grid grid-cols-7 gap-1"
          onMouseLeave={onMouseLeave}
        >
          {cells.map((cell) => (
            <DayCell
              key={cell.key}
              cell={cell}
              state={cell.day ? getDayState(cell.key) : null}
              onClick={handleDayClick}
              onMouseEnter={handleDayHover}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Selection hint */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 text-center"
      >
        <p className="font-mono text-[10px] tracking-widest text-muted/60 uppercase">
          {selectionPhase === 'idle' && 'click a date to start a range'}
          {selectionPhase === 'selecting' && '↑ now click an end date'}
          {selectionPhase === 'done' && effectiveStart && effectiveEnd && (
            <>
              {effectiveStart === effectiveEnd
                ? effectiveStart
                : `${effectiveStart} → ${effectiveEnd}`}
            </>
          )}
        </p>
      </motion.div>
    </div>
  );
}