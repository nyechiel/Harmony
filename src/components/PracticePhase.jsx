import { useState, useCallback } from 'react';
import Piano from './Piano';
import { playSequence, playNotes } from '../utils/audio';
import { markLessonPhaseComplete } from '../utils/storage';
import {
  generateIntervalQuestion,
  generateChordQuestion,
  getIntervalName,
  noteToMidi,
} from '../data/curriculum';

const REQUIRED_PRACTICE = 5;

export default function PracticePhase({ lesson, onComplete }) {
  const isChordLesson = lesson.type === 'chords';

  const generateQuestion = useCallback(() => {
    if (isChordLesson) {
      return generateChordQuestion(lesson.chordTypes);
    }
    return generateIntervalQuestion(lesson.intervals);
  }, [lesson, isChordLesson]);

  const [question, setQuestion] = useState(() => generateQuestion());
  const [showAnswer, setShowAnswer] = useState(false);
  const [practiceCount, setPracticeCount] = useState(0);
  const [showDone, setShowDone] = useState(false);
  const [keptPracticing, setKeptPracticing] = useState(false);

  function getHighlights() {
    if (!showAnswer) return {};
    if (isChordLesson) {
      const h = {};
      question.notes.forEach((note, i) => {
        h[note] = {
          type: i === 0 ? 'root' : 'chord',
          label: i === 0 ? `${note.replace(/\d/, '')} (root)` : note.replace(/\d/, ''),
        };
      });
      return h;
    }
    if (question.interval === 0) {
      const noteLetter = question.root.replace(/\d/, '');
      const h = {};
      for (let oct = 3; oct <= 5; oct++) {
        const n = `${noteLetter}${oct}`;
        if (noteToMidi(n) !== null) {
          h[n] = { type: 'root', label: noteLetter };
        }
      }
      return h;
    }
    return {
      [question.root]: { type: 'root', label: `${question.root.replace(/\d/, '')} (root)` },
      [question.target]: { type: 'target', label: `${question.target.replace(/\d/, '')} (${getIntervalName(question.interval)})` },
    };
  }

  function handlePlay() {
    if (isChordLesson) {
      playSequence(question.notes, 0.4);
    } else if (question.interval === 0) {
      playSequence([question.root], 0.6);
    } else {
      playSequence([question.root, question.target], 0.6);
    }
  }

  function handlePlayTogether() {
    if (isChordLesson) {
      playNotes(question.notes);
    }
  }

  function handleShowAnswer() {
    setShowAnswer(true);
    handlePlay();
  }

  function isDuplicate(a, b) {
    if (a.root !== b.root) return false;
    if (a.interval !== undefined) return a.interval === b.interval;
    if (a.typeKey !== undefined) return a.typeKey === b.typeKey;
    return true;
  }

  function advanceQuestion() {
    let next;
    for (let i = 0; i < 10; i++) {
      next = generateQuestion();
      if (!isDuplicate(next, question)) break;
    }
    setQuestion(next);
    setShowAnswer(false);
  }

  function handleNext() {
    const newCount = practiceCount + 1;
    setPracticeCount(newCount);
    if (newCount >= REQUIRED_PRACTICE && !keptPracticing) {
      setShowDone(true);
    } else {
      advanceQuestion();
    }
  }

  function handleKeepPracticing() {
    setKeptPracticing(true);
    setShowDone(false);
    advanceQuestion();
  }

  function handleFinish() {
    markLessonPhaseComplete(lesson.id, 'practice');
    onComplete();
  }

  const prompt = isChordLesson
    ? `Build a ${question.typeName} chord starting from ${question.root.replace(/\d/, '')}`
    : question.interval === 0
      ? `Play the note ${question.root.replace(/\d/, '')}`
      : `Play a ${getIntervalName(question.interval)} up from ${question.root.replace(/\d/, '')}`;

  if (showDone) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Practice</h2>
        <div className="bg-slate-800 rounded-xl p-8 text-center space-y-3">
          <p className="text-xl text-white font-medium">Practice complete!</p>
          <p className="text-slate-400">You finished {practiceCount} exercises. Ready for the quiz?</p>
        </div>
        <div className="flex justify-center gap-3">
          <button
            onClick={handleKeepPracticing}
            className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Keep Practicing
          </button>
          <button
            onClick={handleFinish}
            className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Continue to Quiz →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Practice</h2>
        <span className="text-slate-400 text-sm">
          {keptPracticing ? `${practiceCount} completed` : `${practiceCount} / ${REQUIRED_PRACTICE}`}
        </span>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-2">{prompt}</p>
        {!showAnswer && (
          <p className="text-slate-400">
            Play it on your piano, then check the answer
          </p>
        )}
      </div>

      <Piano highlights={getHighlights()} />

      <div className="flex justify-center gap-3">
        {!showAnswer ? (
          <button
            onClick={handleShowAnswer}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Show Answer
          </button>
        ) : (
          <>
            <button
              onClick={handlePlay}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              Play Again
            </button>
            {isChordLesson && (
              <button
                onClick={handlePlayTogether}
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
              >
                Play as Chord
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              Next
            </button>
            {keptPracticing && (
              <button
                onClick={handleFinish}
                className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors cursor-pointer"
              >
                Continue to Quiz →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
