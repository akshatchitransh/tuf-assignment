import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NotesPanel({
  activeRangeKey,
  notes,
  saveNote,
  deleteNote,
  onClose,
}) {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  // Load existing note when range key changes
  useEffect(() => {
    if (activeRangeKey) {
      setText(notes[activeRangeKey] || '');
      setSaved(false);
    }
  }, [activeRangeKey, notes]);

  const formatKey = (key) => {
    if (!key) return '';
    const [s, e] = key.split('_to_');
    if (s === e) return s;
    return `${s} → ${e}`;
  };

  const handleSave = () => {
    if (!activeRangeKey) return;
    saveNote(activeRangeKey, text);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleDelete = () => {
    if (!activeRangeKey) return;
    deleteNote(activeRangeKey);
    setText('');
    onClose?.();
  };

  const allNoteEntries = Object.entries(notes).filter(([, v]) => v.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col gap-5 h-full"
    >
      {/* Active note editor */}
      <AnimatePresence mode="wait">
        {activeRangeKey ? (
          <motion.div
            key={activeRangeKey}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl p-5 shadow-note border border-accent/10"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-muted mb-0.5">
                  Note for
                </p>
                <p className="font-body text-xs font-medium text-ink">{formatKey(activeRangeKey)}</p>
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 rounded-full bg-paper text-muted hover:text-ink flex items-center justify-center text-sm transition-colors"
                aria-label="Close editor"
              >
                ×
              </button>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a note for this date range…"
              rows={4}
              className="w-full resize-none text-sm font-body text-ink bg-paper/60 rounded-xl p-3 border border-accent/10 focus:outline-none focus:ring-2 focus:ring-accent/30 placeholder:text-muted/50 leading-relaxed"
            />

            <div className="flex gap-2 mt-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSave}
                className="flex-1 py-2 rounded-xl bg-accent text-white text-xs font-body font-medium tracking-wide transition-all"
              >
                {saved ? '✓ Saved' : 'Save Note'}
              </motion.button>
              {notes[activeRangeKey] && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDelete}
                  className="px-3 py-2 rounded-xl border border-red-200 text-red-400 text-xs font-body hover:bg-red-50 transition-colors"
                >
                  Delete
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="no-selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white/60 rounded-2xl p-5 border border-dashed border-accent/20 text-center"
          >
            <div className="text-2xl mb-2 opacity-40">📅</div>
            <p className="font-body text-sm text-muted leading-relaxed">
              Select a date range on the calendar to add a note
            </p>
            <p className="font-mono text-[10px] tracking-widest text-muted/50 uppercase mt-2">
              click · click · write
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All notes list */}
      {allNoteEntries.length > 0 && (
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted mb-3 px-1">
            All Notes
          </p>
          <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
            <AnimatePresence>
              {allNoteEntries.map(([key, val]) => (
                <motion.button
                  key={key}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  whileHover={{ x: 2 }}
                  onClick={() => {/* handled by parent */}}
                  className="text-left bg-white rounded-xl p-3.5 border border-accent/8 shadow-sm hover:shadow-cell transition-shadow group"
                >
                  <p className="font-mono text-[9px] tracking-wider uppercase text-accent mb-1">
                    {formatKey(key)}
                  </p>
                  <p className="font-body text-xs text-ink/70 leading-relaxed line-clamp-2">
                    {val}
                  </p>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-auto pt-4 border-t border-accent/10">
        <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-muted/60 mb-2">Legend</p>
        <div className="flex flex-col gap-1.5">
          {[
            { color: 'bg-accent', label: 'Range start' },
            { color: 'bg-accent-light ring-2 ring-accent', label: 'Range end' },
            { color: 'bg-range', label: 'In range' },
            { color: 'bg-green-100 ring-2 ring-today', label: "Today" },
            { color: 'bg-white', label: '● Holiday', dot: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className={`w-4 h-4 rounded-md flex-shrink-0 ${item.color} ${item.dot ? 'relative' : ''}`}>
                {item.dot && (
                  <span className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-holiday" />
                )}
              </span>
              <span className="font-body text-[10px] text-muted">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}