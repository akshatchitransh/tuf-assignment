import { useState, useMemo, useCallback } from 'react';
import {
  buildCalendarGrid,
  toDateKey,
  makeDate,
  normalizeRange,
  toRangeKey,
  MONTHS,
} from '../utils/dateUtils';
import { useLocalStorage } from './useLocalStorage';

export function useCalendar() {
  const today = new Date();

  // ── Current view month/year ──────────────────────────────────────────────
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  // ── Selection state: null | 'selecting' | 'done' ────────────────────────
  const [selectionPhase, setSelectionPhase] = useState('idle'); // idle | selecting | done
  const [startKey, setStartKey] = useState(null);
  const [endKey, setEndKey] = useState(null);
  const [hoverKey, setHoverKey] = useState(null);

  // ── Notes persisted to localStorage ─────────────────────────────────────
  const [notes, setNotes] = useLocalStorage('wall-calendar-notes', {});

  // ── Active note being edited ─────────────────────────────────────────────
  const [activeRangeKey, setActiveRangeKey] = useState(null);

  // ── Calendar grid cells (memoized) ───────────────────────────────────────
  const cells = useMemo(() => buildCalendarGrid(year, month), [year, month]);

  // ── Month navigation ─────────────────────────────────────────────────────
  const goToPrevMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 0) { setYear((y) => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setMonth((m) => {
      if (m === 11) { setYear((y) => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const goToToday = useCallback(() => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  }, []);

  // ── Date click handler ───────────────────────────────────────────────────
  const handleDayClick = useCallback((day) => {
    if (!day) return;
    const key = toDateKey(makeDate(year, month, day));

    if (selectionPhase === 'idle' || selectionPhase === 'done') {
      // Start fresh selection
      setStartKey(key);
      setEndKey(null);
      setHoverKey(null);
      setActiveRangeKey(null);
      setSelectionPhase('selecting');
    } else if (selectionPhase === 'selecting') {
      // Complete the selection
      const [s, e] = normalizeRange(startKey, key);
      setStartKey(s);
      setEndKey(e);
      setSelectionPhase('done');
      const rk = toRangeKey(s, e);
      setActiveRangeKey(rk);
    }
  }, [selectionPhase, startKey, year, month]);

  const handleDayHover = useCallback((day) => {
    if (selectionPhase !== 'selecting' || !day) return;
    setHoverKey(toDateKey(makeDate(year, month, day)));
  }, [selectionPhase, year, month]);

  const clearSelection = useCallback(() => {
    setSelectionPhase('idle');
    setStartKey(null);
    setEndKey(null);
    setHoverKey(null);
    setActiveRangeKey(null);
  }, []);

  // ── Compute effective range for rendering ────────────────────────────────
  const effectiveStart = useMemo(() => {
    if (selectionPhase === 'selecting' && hoverKey) {
      return normalizeRange(startKey, hoverKey)[0];
    }
    return startKey;
  }, [selectionPhase, startKey, hoverKey]);

  const effectiveEnd = useMemo(() => {
    if (selectionPhase === 'selecting' && hoverKey) {
      return normalizeRange(startKey, hoverKey)[1];
    }
    return endKey;
  }, [selectionPhase, startKey, endKey, hoverKey]);

  // ── Day cell state helper ────────────────────────────────────────────────
  const getDayState = useCallback((cellKey) => {
    if (!cellKey) return 'empty';
    const isStart = cellKey === effectiveStart;
    const isEnd = cellKey === effectiveEnd && effectiveEnd !== effectiveStart;
    const inRange = effectiveStart && effectiveEnd &&
      cellKey > effectiveStart && cellKey < effectiveEnd;
    const isHoverPreview = selectionPhase === 'selecting' && inRange;
    const hasNote = Object.keys(notes).some((rk) => {
      const [s, e] = rk.split('_to_');
      return cellKey >= s && cellKey <= e;
    });

    return { isStart, isEnd, inRange, isHoverPreview, hasNote };
  }, [effectiveStart, effectiveEnd, notes, selectionPhase]);

  // ── Notes CRUD ────────────────────────────────────────────────────────────
  const saveNote = useCallback((rangeKey, text) => {
    setNotes((prev) => ({ ...prev, [rangeKey]: text }));
  }, [setNotes]);

  const deleteNote = useCallback((rangeKey) => {
    setNotes((prev) => {
      const next = { ...prev };
      delete next[rangeKey];
      return next;
    });
  }, [setNotes]);

  const getNote = useCallback((rangeKey) => notes[rangeKey] || '', [notes]);

  return {
    // View
    year, month, cells,
    monthName: MONTHS[month],
    // Navigation
    goToPrevMonth, goToNextMonth, goToToday,
    // Selection
    selectionPhase, startKey, endKey, hoverKey,
    effectiveStart, effectiveEnd,
    handleDayClick, handleDayHover, clearSelection,
    getDayState, activeRangeKey, setActiveRangeKey,
    // Notes
    notes, saveNote, deleteNote, getNote,
  };
}