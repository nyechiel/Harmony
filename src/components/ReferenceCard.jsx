import { useState } from 'react';
import {
  NOTE_NAMES,
  INTERVAL_NAMES,
  INTERVAL_SHORT,
  CHORD_TYPES,
  SCALE_TYPES,
  noteToMidi,
  midiToNote,
} from '../data/curriculum';
import { playNotes, playSequence, ensureAudioReady } from '../utils/audio';

const BLACK_KEYS = new Set([1, 3, 6, 8, 10]);
const PREVIEW_START = noteToMidi('C4');
const PREVIEW_END = noteToMidi('B5');

function MiniPiano({ rootMidi, intervals }) {
  const highlighted = new Set(intervals.map(i => rootMidi + i));

  const keys = [];
  for (let midi = PREVIEW_START; midi <= PREVIEW_END; midi++) {
    keys.push({ midi, noteIndex: midi % 12, isBlack: BLACK_KEYS.has(midi % 12) });
  }

  const whiteKeys = keys.filter(k => !k.isBlack);
  const wPct = 100 / whiteKeys.length;

  function whiteIdx(midi) {
    return whiteKeys.findIndex(k => k.midi === midi);
  }

  function blackLeft(midi) {
    let search = midi - 1;
    while (BLACK_KEYS.has(search % 12)) search--;
    const idx = whiteIdx(search);
    const offsets = { 1: 0.6, 3: 0.6, 6: 0.55, 8: 0.6, 10: 0.65 };
    return (idx + (offsets[midi % 12] || 0.6)) * wPct;
  }

  return (
    <div className="relative" style={{ height: '64px' }}>
      {whiteKeys.map(k => {
        const active = highlighted.has(k.midi);
        const isRoot = k.midi === rootMidi;
        const bg = active ? (isRoot ? '#6366f1' : '#a78bfa') : '#f8f8f8';
        return (
          <div
            key={k.midi}
            className="absolute top-0 border border-gray-300 rounded-b-sm"
            style={{ left: `${whiteIdx(k.midi) * wPct}%`, width: `${wPct}%`, height: '100%', backgroundColor: bg }}
          >
            {active && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-medium" style={{ color: '#fff' }}>
                {midiToNote(k.midi).replace(/\d$/, '')}
              </span>
            )}
          </div>
        );
      })}
      {keys.filter(k => k.isBlack).map(k => {
        const active = highlighted.has(k.midi);
        const isRoot = k.midi === rootMidi;
        const bg = active ? (isRoot ? '#6366f1' : '#a78bfa') : '#1a1a1a';
        return (
          <div
            key={k.midi}
            className="absolute top-0 rounded-b-sm"
            style={{ left: `${blackLeft(k.midi)}%`, width: `${wPct * 0.6}%`, height: '58%', backgroundColor: bg, zIndex: 2 }}
          >
            {active && (
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[8px] font-medium text-white whitespace-nowrap">
                {midiToNote(k.midi).replace(/\d$/, '')}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function getStepPattern(intervals) {
  const steps = [];
  for (let i = 1; i < intervals.length; i++) {
    const diff = intervals[i] - intervals[i - 1];
    if (diff === 1) steps.push('H');
    else if (diff === 2) steps.push('W');
    else if (diff === 3) steps.push('W+H');
    else steps.push(`${diff}`);
  }
  const lastStep = 12 - intervals[intervals.length - 1];
  if (lastStep === 1) steps.push('H');
  else if (lastStep === 2) steps.push('W');
  else if (lastStep === 3) steps.push('W+H');
  else steps.push(`${lastStep}`);
  return steps.join(' – ');
}

export default function ReferenceCard({ onBack }) {
  const [scaleView, setScaleView] = useState('steps');
  const [rootNote, setRootNote] = useState('C');
  const [hoverIntervals, setHoverIntervals] = useState(null);

  const rootMidi = noteToMidi(rootNote + '4');
  const noteName = (semitones) => midiToNote(rootMidi + semitones).replace(/\d$/, '');

  const intervalKeys = Object.keys(INTERVAL_NAMES).map(Number);
  const chordKeys = Object.keys(CHORD_TYPES);
  const scaleKeys = Object.keys(SCALE_TYPES);

  async function handlePlayInterval(semitones) {
    await ensureAudioReady();
    const root = midiToNote(rootMidi);
    const target = midiToNote(rootMidi + semitones);
    if (semitones === 0) {
      await playNotes([root]);
    } else {
      await playSequence([root, target], 0.5);
    }
  }

  async function handlePlayChord(intervals) {
    await ensureAudioReady();
    const notes = intervals.map(i => midiToNote(rootMidi + i));
    await playNotes(notes);
  }

  async function handlePlayScale(intervals) {
    await ensureAudioReady();
    const notes = intervals.map(i => midiToNote(rootMidi + i));
    await playSequence(notes, 0.35);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-4 text-slate-400 hover:text-white text-sm transition-colors cursor-pointer"
      >
        &larr; Back to Dashboard
      </button>

      <h1 className="text-2xl font-bold text-white mb-4">Reference Card</h1>

      {/* Root Note Picker */}
      <div className="mb-6">
        <p className="text-slate-400 text-xs mb-1.5">Root note</p>
        <div className="flex gap-1 flex-wrap">
          {NOTE_NAMES.map(note => (
            <button
              key={note}
              onClick={() => setRootNote(note)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                rootNote === note
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {note}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Piano */}
      <div className="sticky top-0 z-10 mb-6 bg-slate-900/95 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50" style={{ minHeight: '88px' }}>
        {hoverIntervals ? (
          <MiniPiano rootMidi={rootMidi} intervals={hoverIntervals} />
        ) : (
          <div className="flex items-center justify-center h-16 text-slate-600 text-xs">
            Hover over a row to preview notes on the piano
          </div>
        )}
      </div>

      {/* Intervals */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold text-indigo-400 mb-2">Intervals</h2>
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="px-2 py-1.5 text-left font-medium">Short</th>
                <th className="px-2 py-1.5 text-left font-medium">Name</th>
                <th className="px-2 py-1.5 text-center font-medium">Semi</th>
                <th className="px-2 py-1.5 text-left font-medium">From {rootNote}</th>
              </tr>
            </thead>
            <tbody>
              {intervalKeys.map(semitones => (
                <tr
                  key={semitones}
                  tabIndex={0}
                  role="button"
                  onClick={() => handlePlayInterval(semitones)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePlayInterval(semitones); } }}
                  onMouseEnter={() => setHoverIntervals(semitones === 0 ? [0] : [0, semitones])}
                  onMouseLeave={() => setHoverIntervals(null)}
                  className="border-b border-slate-700/50 hover:bg-slate-700/50 cursor-pointer transition-colors focus:bg-slate-700/50 outline-none"
                >
                  <td className="px-2 py-1 text-slate-300 font-mono">{INTERVAL_SHORT[semitones]}</td>
                  <td className="px-2 py-1 text-slate-200">{INTERVAL_NAMES[semitones]}</td>
                  <td className="px-2 py-1 text-center text-slate-400">{semitones}</td>
                  <td className="px-2 py-1 text-slate-300">{rootNote} &rarr; {noteName(semitones)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-slate-500 text-xs mt-1">Click a row to hear the interval</p>
      </section>

      {/* Chords */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold text-violet-400 mb-2">Chords</h2>
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="px-2 py-1.5 text-left font-medium">Name</th>
                <th className="px-2 py-1.5 text-left font-medium">Intervals</th>
                <th className="px-2 py-1.5 text-left font-medium">Notes from {rootNote}</th>
              </tr>
            </thead>
            <tbody>
              {chordKeys.map(key => {
                const chord = CHORD_TYPES[key];
                const notes = chord.intervals.map(i => noteName(i));
                return (
                  <tr
                    key={key}
                    tabIndex={0}
                    role="button"
                    onClick={() => handlePlayChord(chord.intervals)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePlayChord(chord.intervals); } }}
                    onMouseEnter={() => setHoverIntervals(chord.intervals)}
                    onMouseLeave={() => setHoverIntervals(null)}
                    className="border-b border-slate-700/50 hover:bg-slate-700/50 cursor-pointer transition-colors focus:bg-slate-700/50 outline-none"
                  >
                    <td className="px-2 py-1 text-slate-200">{chord.name}</td>
                    <td className="px-2 py-1 text-slate-400 font-mono">{chord.intervals.join('-')}</td>
                    <td className="px-2 py-1 text-slate-300">{notes.join(', ')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-slate-500 text-xs mt-1">Click a row to hear the chord</p>
      </section>

      {/* Scales */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-amber-400">Scales</h2>
          <div className="flex items-center gap-2">
            {scaleView === 'steps' && <span className="text-slate-500 text-xs">W = whole step, H = half step</span>}
            <div className="flex bg-slate-700 rounded-lg overflow-hidden text-xs">
              <button
                onClick={() => setScaleView('steps')}
                className={`px-3 py-1 transition-colors cursor-pointer ${scaleView === 'steps' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                W / H
              </button>
              <button
                onClick={() => setScaleView('positions')}
                className={`px-3 py-1 transition-colors cursor-pointer ${scaleView === 'positions' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Semitones
              </button>
            </div>
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="px-2 py-1.5 text-left font-medium">Name</th>
                <th className="px-2 py-1.5 text-left font-medium">
                  {scaleView === 'steps' ? 'Steps' : 'Positions'}
                </th>
                <th className="px-2 py-1.5 text-left font-medium">Notes from {rootNote}</th>
              </tr>
            </thead>
            <tbody>
              {scaleKeys.map(key => {
                const scale = SCALE_TYPES[key];
                const notes = scale.intervals.map(i => noteName(i));
                const pattern = scaleView === 'steps'
                  ? getStepPattern(scale.intervals)
                  : scale.intervals.join('-');
                return (
                  <tr
                    key={key}
                    tabIndex={0}
                    role="button"
                    onClick={() => handlePlayScale(scale.intervals)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePlayScale(scale.intervals); } }}
                    onMouseEnter={() => setHoverIntervals(scale.intervals)}
                    onMouseLeave={() => setHoverIntervals(null)}
                    className="border-b border-slate-700/50 hover:bg-slate-700/50 cursor-pointer transition-colors focus:bg-slate-700/50 outline-none"
                  >
                    <td className="px-2 py-1 text-slate-200">{scale.name}</td>
                    <td className="px-2 py-1 text-slate-400 font-mono">{pattern}</td>
                    <td className="px-2 py-1 text-slate-300">{notes.join(', ')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-slate-500 text-xs mt-1">Click a row to hear the scale</p>
      </section>
    </div>
  );
}
