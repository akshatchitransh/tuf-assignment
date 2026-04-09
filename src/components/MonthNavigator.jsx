import { motion } from 'framer-motion';
import { DAYS_OF_WEEK } from '../utils/dateUtils';

export default function MonthNavigator({ monthName, year, onPrev, onNext }) {
  return (
    <div className="mb-4">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-mono tracking-wider uppercase text-muted py-1"
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}