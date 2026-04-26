import { useState, useEffect } from 'react';
import { NOTE_NAMES, noteToMidi, midiToNote } from '../data/curriculum';
import { playNote } from '../utils/audio';
const BLACK_KEYS = new Set([1, 3, 6, 8, 10]);

function useResponsiveRange(startNote, endNote) {
  const [range, setRange] = useState(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
    if (w < 480) return { start: 'C4', end: 'B4' };
    if (w < 768) return { start: 'C3', end: 'B4' };
    return { start: startNote, end: endNote };
  });

  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      if (w < 480) setRange({ start: 'C4', end: 'B4' });
      else if (w < 768) setRange({ start: 'C3', end: 'B4' });
      else setRange({ start: startNote, end: endNote });
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [startNote, endNote]);

  return range;
}

export default function Piano({
  startNote = 'C3',
  endNote = 'B5',
  highlights = {},
  onKeyClick,
  disabled = false,
}) {
  const range = useResponsiveRange(startNote, endNote);
  const startMidi = noteToMidi(range.start);
  const endMidi = noteToMidi(range.end);

  const keys = [];
  for (let midi = startMidi; midi <= endMidi; midi++) {
    const noteIndex = midi % 12;
    const noteName = midiToNote(midi);
    const isBlack = BLACK_KEYS.has(noteIndex);
    keys.push({ midi, noteName, noteIndex, isBlack });
  }

  const whiteKeys = keys.filter(k => !k.isBlack);
  const allKeys = keys;

  function handleClick(key, e) {
    if (disabled) return;
    playNote(key.noteName, e.shiftKey ? '2m' : '2n');
    if (onKeyClick) onKeyClick(key.noteName);
  }

  function getHighlightStyle(noteName) {
    const h = highlights[noteName];
    if (!h) return {};
    const colors = {
      root: '#6366f1',
      target: '#a78bfa',
      correct: '#22c55e',
      incorrect: '#ef4444',
      chord: '#818cf8',
    };
    return {
      backgroundColor: colors[h.type] || colors.target,
    };
  }

  function getLabel(noteName) {
    const h = highlights[noteName];
    if (h && h.label) return h.label;
    return null;
  }

  const whiteKeyWidth = 100 / whiteKeys.length;

  function getWhiteKeyIndex(midi) {
    return whiteKeys.findIndex(k => k.midi === midi);
  }

  function getBlackKeyLeft(midi) {
    const noteIndex = midi % 12;
    const prevWhiteMidi = midi - 1;
    let searchMidi = prevWhiteMidi;
    while (BLACK_KEYS.has(searchMidi % 12)) {
      searchMidi--;
    }
    const whiteIdx = getWhiteKeyIndex(searchMidi);
    if (whiteIdx === -1) return 0;

    const offsets = { 1: 0.6, 3: 0.6, 6: 0.55, 8: 0.6, 10: 0.65 };
    const offset = offsets[noteIndex] || 0.6;
    return (whiteIdx + offset) * whiteKeyWidth;
  }

  return (
    <div className="relative select-none mx-auto" style={{ maxWidth: '900px' }}>
      <p className="text-slate-500 text-xs text-center mb-1">Hold Shift + click to sustain notes together</p>
      <div className="relative" style={{ height: '180px' }}>
        {whiteKeys.map((key) => {
          const idx = getWhiteKeyIndex(key.midi);
          const highlight = getHighlightStyle(key.noteName);
          const label = getLabel(key.noteName);
          const hasHighlight = !!highlights[key.noteName];
          const noteLetter = NOTE_NAMES[key.noteIndex];
          return (
            <button
              key={key.midi}
              onClick={(e) => handleClick(key, e)}
              className="absolute top-0 border border-gray-300 rounded-b-md transition-colors cursor-pointer hover:bg-gray-200 active:bg-gray-300"
              style={{
                left: `${idx * whiteKeyWidth}%`,
                width: `${whiteKeyWidth}%`,
                height: '100%',
                backgroundColor: hasHighlight ? highlight.backgroundColor : '#f8f8f8',
                zIndex: 1,
              }}
            >
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium"
                style={{ color: hasHighlight ? '#fff' : '#666' }}>
                {label || noteLetter}
              </span>
            </button>
          );
        })}
        {allKeys.filter(k => k.isBlack).map((key) => {
          const left = getBlackKeyLeft(key.midi);
          const highlight = getHighlightStyle(key.noteName);
          const label = getLabel(key.noteName);
          const hasHighlight = !!highlights[key.noteName];
          return (
            <button
              key={key.midi}
              onClick={(e) => handleClick(key, e)}
              className="absolute top-0 rounded-b-md cursor-pointer transition-colors hover:bg-gray-700 active:bg-gray-600"
              style={{
                left: `${left}%`,
                width: `${whiteKeyWidth * 0.6}%`,
                height: '60%',
                backgroundColor: hasHighlight ? highlight.backgroundColor : '#1a1a1a',
                zIndex: 2,
              }}
            >
              {label && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-white font-medium whitespace-nowrap">
                  {label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
