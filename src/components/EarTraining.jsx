import { useState, useEffect, useRef } from 'react';
import Piano from './Piano';
import { playSequence, playNotes } from '../utils/audio';
import { reviewItem } from '../utils/spacedRepetition';
import { updateStreak } from '../utils/storage';

import {
  generateIntervalQuestion,
  generateChordQuestion,
  getIntervalName,
  INTERVAL_NAMES,
  CHORD_TYPES,
} from '../data/curriculum';

const ALL_INTERVALS = Object.keys(INTERVAL_NAMES).map(Number);

const EAR_CHORD_KEYS = ['major', 'minor', 'diminished', 'augmented', 'sus2', 'sus4'];

function generateEarQuestion(mode) {
  if (mode === 'intervals') {
    const q = generateIntervalQuestion(ALL_INTERVALS);
    return { ...q, questionType: 'intervals' };
  }
  const q = generateChordQuestion(EAR_CHORD_KEYS);
  return { ...q, questionType: 'chords' };
}

function getIntervalChoices() {
  return ALL_INTERVALS
    .map(k => ({ key: k, label: getIntervalName(k) }));
}

function getChordChoices() {
  return EAR_CHORD_KEYS
    .map(k => ({ key: k, label: CHORD_TYPES[k].name }));
}

export default function EarTraining({ onDone }) {
  const [mode, setMode] = useState('intervals');
  const [playbackMode, setPlaybackMode] = useState('melodic');
  const [question, setQuestion] = useState(() => generateEarQuestion('intervals'));
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const isChord = question.questionType === 'chords';
  const correctKey = isChord ? question.typeKey : question.interval;

  const choices = isChord ? getChordChoices() : getIntervalChoices();

  const playbackModeRef = useRef(playbackMode);
  useEffect(() => {
    playbackModeRef.current = playbackMode;
  }, [playbackMode]);

  function playIntervalNow() {
    if (playbackModeRef.current === 'harmonic') {
      playNotes([question.root, question.target]);
    } else {
      playSequence([question.root, question.target], 0.6);
    }
  }

  const questionRef = useRef(question);
  useEffect(() => {
    questionRef.current = question;
    const timer = setTimeout(() => {
      if (questionRef.current === question) {
        if (question.questionType === 'chords') {
          playNotes(question.notes);
        } else {
          playIntervalNow();
        }
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [question]);

  function handlePlay() {
    if (isChord) {
      playNotes(question.notes);
    } else {
      playIntervalNow();
    }
  }

  function handleAnswer(choiceKey) {
    if (answered) return;
    setSelectedAnswer(choiceKey);
    setAnswered(true);
    if (total === 0) updateStreak();
    setTotal(prev => prev + 1);

    const correct = choiceKey === correctKey;
    setWasCorrect(correct);
    if (correct) setScore(prev => prev + 1);

    const srId = isChord
      ? `ear:chord:${question.typeKey}`
      : `ear:interval:${question.interval}`;
    reviewItem(srId, correct ? 5 : 1);
  }

  function getHighlights() {
    if (!answered) return {};
    if (isChord) {
      const h = {};
      question.notes.forEach((note, i) => {
        h[note] = { type: i === 0 ? 'root' : 'chord', label: note.replace(/\d/, '') };
      });
      return h;
    }
    return {
      [question.root]: { type: 'root', label: question.root.replace(/\d/, '') },
      [question.target]: { type: 'target', label: question.target.replace(/\d/, '') },
    };
  }

  function handleNext() {
    const q = generateEarQuestion(mode);
    setQuestion(q);
    setAnswered(false);
    setSelectedAnswer(null);
    setWasCorrect(false);
  }

  function handleSwitchMode(newMode) {
    if (newMode === mode) return;
    setMode(newMode);
    setQuestion(generateEarQuestion(newMode));
    setAnswered(false);
    setSelectedAnswer(null);
    setWasCorrect(false);
    setScore(0);
    setTotal(0);
  }

  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={onDone}
          className="text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          ← Back
        </button>
        <a
          href="/?view=reference"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
        >
          Reference Card
        </a>
      </div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Ear Training</h2>
        <span className="text-green-400 font-medium">{score}/{total} ({pct}%)</span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => handleSwitchMode('intervals')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
            mode === 'intervals'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
          }`}
        >
          Intervals
        </button>
        <button
          onClick={() => handleSwitchMode('chords')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
            mode === 'chords'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
          }`}
        >
          Chords
        </button>
      </div>

      {!isChord && (
        <div className="flex items-center justify-center gap-3">
          <div className="flex bg-slate-700 rounded-lg overflow-hidden text-xs">
            <button
              onClick={() => setPlaybackMode('melodic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'melodic' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Melodic
            </button>
            <button
              onClick={() => setPlaybackMode('harmonic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'harmonic' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Harmonic
            </button>
          </div>
          <span className="text-slate-500 text-xs">{playbackMode === 'melodic' ? 'Notes played one after another' : 'Notes played simultaneously'}</span>
        </div>
      )}

      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-1">
          {isChord
            ? 'What chord is being played?'
            : 'What interval is being played?'}
        </p>
        <p className="text-slate-400 text-sm">
          Listen carefully — no hints on the piano!
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handlePlay}
          className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-medium text-lg transition-colors cursor-pointer"
        >
          {answered ? 'Play Again' : (isChord ? 'Play Chord' : 'Play Interval')}
        </button>
      </div>

      <Piano highlights={getHighlights()} />

      <div className={`grid gap-3 ${isChord ? 'grid-cols-2' : 'grid-cols-3 sm:grid-cols-4'}`}>
        {choices.map(choice => {
          let btnClass = 'bg-slate-700 hover:bg-slate-600 text-white';
          if (answered) {
            if (choice.key === correctKey) btnClass = 'bg-green-600 text-white';
            else if (choice.key === selectedAnswer) btnClass = 'bg-red-600 text-white';
            else btnClass = 'bg-slate-700/50 text-slate-400';
          }
          return (
            <button
              key={choice.key}
              onClick={() => handleAnswer(choice.key)}
              disabled={answered}
              className={`px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default ${btnClass}`}
            >
              {choice.label}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="space-y-3">
          <p className={`text-center text-lg font-medium ${wasCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {wasCorrect
              ? 'Correct!'
              : `That was ${isChord ? CHORD_TYPES[correctKey].name : getIntervalName(correctKey)}`}
          </p>
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              Next Question
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
