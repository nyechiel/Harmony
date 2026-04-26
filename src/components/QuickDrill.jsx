import { useState } from 'react';
import Piano from './Piano';
import { playNotes, playSequence } from '../utils/audio';
import { reviewItem, getWeakItems } from '../utils/spacedRepetition';

import {
  modules,
  generateIntervalQuestion,
  generateChordQuestion,
  getIntervalName,
  INTERVAL_NAMES,
  CHORD_TYPES,
} from '../data/curriculum';
import { getLessonProgress, updateStreak } from '../utils/storage';

const MIN_CHOICES = 4;

function getCompletedLessons() {
  const completed = [];
  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      const progress = getLessonProgress(lesson.id);
      if (progress.quiz && (lesson.type === 'intervals' || lesson.type === 'chords')) {
        // Only include interval/chord lessons (skip note-identify, octave-find)
        if (!lesson.quizType) {
          completed.push(lesson);
        }
      }
    }
  }
  return completed;
}

function collectAllItems(lessons) {
  const items = [];
  for (const lesson of lessons) {
    if (lesson.type === 'chords' && lesson.chordTypes) {
      for (const ct of lesson.chordTypes) {
        items.push({ lessonId: lesson.id, type: 'chords', key: ct, chordTypes: lesson.chordTypes });
      }
    } else if (lesson.type === 'intervals' && lesson.intervals) {
      for (const iv of lesson.intervals) {
        items.push({ lessonId: lesson.id, type: 'intervals', key: iv, intervals: lesson.intervals });
      }
    }
  }
  return items;
}

function pickQuestion(allItems) {
  // Prioritize weak items but mix in random ones
  const weakItems = getWeakItems(20);
  const weakIds = new Set(weakItems.map(w => w.id));

  // Find items that match weak spaced-rep entries
  const weakMatches = allItems.filter(item => {
    const srId = `${item.lessonId}:${item.key}`;
    return weakIds.has(srId);
  });

  // 60% chance to pick a weak item if available
  let picked;
  if (weakMatches.length > 0 && Math.random() < 0.6) {
    picked = weakMatches[Math.floor(Math.random() * weakMatches.length)];
  } else {
    picked = allItems[Math.floor(Math.random() * allItems.length)];
  }

  return picked;
}

function generateQuestion(picked) {
  if (picked.type === 'chords') {
    const q = generateChordQuestion([picked.key]);
    return { ...q, questionType: 'chords', lessonId: picked.lessonId, chordTypes: picked.chordTypes };
  }
  const q = generateIntervalQuestion([picked.key]);
  return { ...q, questionType: 'intervals', lessonId: picked.lessonId, intervals: picked.intervals };
}

function getChoices(question, allItems) {
  const isChord = question.questionType === 'chords';

  if (isChord) {
    // Gather all chord types from completed lessons
    const allChordKeys = new Set();
    for (const item of allItems) {
      if (item.type === 'chords') allChordKeys.add(item.key);
    }
    const choices = [{ key: question.typeKey, label: CHORD_TYPES[question.typeKey].name }];
    const others = [...allChordKeys].filter(k => k !== question.typeKey);

    // Add from lesson's own chord types first
    for (const k of (question.chordTypes || [])) {
      if (k !== question.typeKey && choices.length < MIN_CHOICES) {
        choices.push({ key: k, label: CHORD_TYPES[k].name });
      }
    }
    // Fill with other completed chord types
    const shuffled = others.sort(() => Math.random() - 0.5);
    for (const k of shuffled) {
      if (choices.length >= MIN_CHOICES) break;
      if (!choices.find(c => c.key === k)) {
        choices.push({ key: k, label: CHORD_TYPES[k].name });
      }
    }
    // If still not enough, pull from all chord types
    if (choices.length < MIN_CHOICES) {
      const allKeys = Object.keys(CHORD_TYPES);
      for (const k of allKeys.sort(() => Math.random() - 0.5)) {
        if (choices.length >= MIN_CHOICES) break;
        if (!choices.find(c => c.key === k)) {
          choices.push({ key: k, label: CHORD_TYPES[k].name });
        }
      }
    }
    return choices.sort(() => Math.random() - 0.5);
  }

  // Intervals
  const allIntervalKeys = new Set();
  for (const item of allItems) {
    if (item.type === 'intervals') allIntervalKeys.add(item.key);
  }
  const choices = [{ key: question.interval, label: getIntervalName(question.interval) }];
  const others = [...allIntervalKeys].filter(k => k !== question.interval);

  // Add from lesson's own intervals first
  for (const k of (question.intervals || [])) {
    if (k !== question.interval && choices.length < MIN_CHOICES) {
      choices.push({ key: k, label: getIntervalName(k) });
    }
  }
  // Fill with other completed intervals
  const shuffled = others.sort(() => Math.random() - 0.5);
  for (const k of shuffled) {
    if (choices.length >= MIN_CHOICES) break;
    if (!choices.find(c => c.key === k)) {
      choices.push({ key: k, label: getIntervalName(k) });
    }
  }
  // If still not enough, pull from all intervals
  if (choices.length < MIN_CHOICES) {
    const allKeys = Object.keys(INTERVAL_NAMES).map(Number);
    for (const k of allKeys.sort(() => Math.random() - 0.5)) {
      if (choices.length >= MIN_CHOICES) break;
      if (!choices.find(c => c.key === k)) {
        choices.push({ key: k, label: getIntervalName(k) });
      }
    }
  }
  return choices.sort(() => Math.random() - 0.5);
}

export default function QuickDrill({ onDone }) {
  const [completedLessons] = useState(() => getCompletedLessons());
  const [allItems] = useState(() => collectAllItems(completedLessons));

  const [question, setQuestion] = useState(() => {
    if (allItems.length === 0) return null;
    const picked = pickQuestion(allItems);
    return generateQuestion(picked);
  });
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [choices, setChoices] = useState(() => question ? getChoices(question, allItems) : []);
  const [playbackMode, setPlaybackMode] = useState('melodic');

  if (allItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 text-center">
        <h2 className="text-2xl font-bold text-white">Quick Drill</h2>
        <div className="bg-slate-800 rounded-xl p-8">
          <p className="text-slate-300 text-lg">No completed lessons yet.</p>
          <p className="text-slate-400 mt-2">Complete at least one interval or chord lesson quiz to unlock Quick Drill.</p>
        </div>
        <button
          onClick={onDone}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const isChord = question.questionType === 'chords';
  const correctKey = isChord ? question.typeKey : question.interval;

  function handlePlay() {
    if (isChord) {
      playSequence(question.notes, 0.3);
    } else if (playbackMode === 'harmonic') {
      playNotes([question.root, question.target]);
    } else {
      playSequence([question.root, question.target], 0.6);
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

    const srId = `${question.lessonId}:${isChord ? question.typeKey : question.interval}`;
    reviewItem(srId, correct ? 5 : 1);
    handlePlay();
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
    const picked = pickQuestion(allItems);
    const q = generateQuestion(picked);
    setQuestion(q);
    setChoices(getChoices(q, allItems));
    setAnswered(false);
    setSelectedAnswer(null);
    setWasCorrect(false);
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
        <h2 className="text-2xl font-bold text-white">Quick Drill</h2>
        <span className="text-green-400 font-medium">{score}/{total} ({pct}%)</span>
      </div>

      {!isChord && (
        <div className="flex justify-center">
          <div className="flex bg-slate-700 rounded-lg overflow-hidden text-xs">
            <button
              onClick={() => setPlaybackMode('melodic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'melodic' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Melodic
            </button>
            <button
              onClick={() => setPlaybackMode('harmonic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'harmonic' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Harmonic
            </button>
          </div>
        </div>
      )}

      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-1">
          {isChord
            ? 'What chord is being played?'
            : 'What interval is being played?'}
        </p>
        <p className="text-slate-400 text-sm">
          Root note: {question.root.replace(/\d/, '')}
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handlePlay}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium text-lg transition-colors cursor-pointer"
        >
          {answered ? 'Play Again' : (isChord ? 'Play Chord' : 'Play Interval')}
        </button>
      </div>

      <Piano highlights={getHighlights()} />

      <div className="grid grid-cols-2 gap-3">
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
              className={`px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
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
