import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Calendar from './components/Calendar';
import NotesPanel from './components/NotesPanel';
import { useCalendar } from './utils/useCalendar';

export default function App() {
  const {
    year, month, cells, monthName,
    goToPrevMonth, goToNextMonth, goToToday,
    selectionPhase, effectiveStart, effectiveEnd,
    handleDayClick, handleDayHover, clearSelection,
    getDayState, activeRangeKey, setActiveRangeKey,
    notes, saveNote, deleteNote,
  } = useCalendar();

  const handleMouseLeaveGrid = () => {
    // hoverKey cleared internally when not hovering
  };

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-4 lg:p-8"
      style={{
        backgroundImage: `radial-gradient(ellipse at 20% 50%, #ede8df 0%, #faf8f3 60%)`,
      }}
    >
      {/* Decorative background texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl shadow-calendar rounded-3xl overflow-hidden bg-paper"
        style={{ boxShadow: '0 32px 80px -12px rgba(26,21,18,0.18), 0 8px 24px -4px rgba(26,21,18,0.10)' }}
      >
        {/* Top binding strip — wall calendar look */}
        <div className="absolute top-0 left-0 right-0 h-3 bg-ink/90 z-20 flex items-center justify-center gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-paper/20" />
          ))}
        </div>

        <div className="flex flex-col lg:flex-row pt-3">
          {/* ── LEFT: Hero image panel ── */}
          <div className="lg:w-[42%] h-[240px] lg:h-auto lg:min-h-[620px] flex-shrink-0">
            <Header
              month={month}
              year={year}
              onPrevMonth={goToPrevMonth}
              onNextMonth={goToNextMonth}
              onToday={goToToday}
            />
          </div>

          {/* ── RIGHT: Calendar + Notes ── */}
          <div className="flex-1 flex flex-col lg:flex-row">
            {/* Calendar section */}
            <div className="flex-1 p-5 lg:p-7 flex flex-col justify-center">
              {/* Month + year heading (desktop complement) */}
              <div className="flex items-baseline justify-between mb-5">
                <div>
                  <motion.h2
                    key={`heading-${month}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-2xl lg:text-3xl font-bold text-ink"
                  >
                    {monthName}
                  </motion.h2>
                  <p className="font-mono text-xs text-muted tracking-widest">{year}</p>
                </div>

                {/* Selection clear button */}
                <AnimatePresence>
                  {selectionPhase !== 'idle' && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={clearSelection}
                      className="text-[10px] font-mono tracking-widest uppercase text-muted hover:text-ink border border-muted/30 px-2.5 py-1.5 rounded-full transition-colors"
                    >
                      Clear ×
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <Calendar
                cells={cells}
                month={month}
                year={year}
                getDayState={getDayState}
                handleDayClick={handleDayClick}
                handleDayHover={handleDayHover}
                onMouseLeave={handleMouseLeaveGrid}
                selectionPhase={selectionPhase}
                effectiveStart={effectiveStart}
                effectiveEnd={effectiveEnd}
              />
            </div>

            {/* Notes sidebar */}
            <div
              className="lg:w-56 xl:w-64 border-t lg:border-t-0 lg:border-l border-accent/10 p-5 lg:p-6 bg-paper/50 flex flex-col overflow-y-auto"
              style={{ maxHeight: '620px' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display italic text-base text-ink font-semibold">Notes</h3>
                <span className="font-mono text-[9px] tracking-widest uppercase text-muted/60 bg-accent/10 px-2 py-0.5 rounded-full">
                  {Object.keys(notes).length} saved
                </span>
              </div>
              <NotesPanel
                activeRangeKey={activeRangeKey}
                notes={notes}
                saveNote={saveNote}
                deleteNote={deleteNote}
                onClose={() => setActiveRangeKey(null)}
              />
            </div>
          </div>
        </div>

        {/* Bottom binding strip */}
        <div className="h-2 bg-ink/5" />
      </motion.div>

      {/* Attribution */}
      <p className="fixed bottom-3 right-4 font-mono text-[9px] tracking-widest uppercase text-muted/40">
        Wall Calendar © {new Date().getFullYear()}
      </p>
    </div>
  );
}