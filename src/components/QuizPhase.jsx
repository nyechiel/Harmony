import { useState, useEffect, useCallback, useRef } from 'react';
import Piano from './Piano';
import { playNote, playNotes, playSequence } from '../utils/audio';
import { markLessonPhaseComplete, saveQuizResult, updateStreak } from '../utils/storage';
import { reviewItem } from '../utils/spacedRepetition';

import {
  generateIntervalQuestion,
  generateChordQuestion,
  generateNoteIdentifyQuestion,
  generateOctaveFindQuestion,
  getIntervalName,
  INTERVAL_NAMES,
  CHORD_TYPES,
  NOTE_NAMES,
} from '../data/curriculum';

const QUIZ_LENGTH = 10;
const MIN_CHOICES = 4;

function QuizComplete({ score, onComplete }) {
  const pct = Math.round((score / QUIZ_LENGTH) * 100);
  const [showCelebration, setShowCelebration] = useState(pct >= 90);
  const [stars] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      left: 5 + Math.random() * 90,
      duration: 1.5 + Math.random(),
      delay: Math.random() * 0.5,
      symbol: ['✦', '★', '✧', '⭐'][i % 4],
    }))
  );

  useEffect(() => {
    if (showCelebration) {
      const timer = setTimeout(() => setShowCelebration(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [showCelebration]);

  return (
    <div className="space-y-6 text-center relative">
      {showCelebration && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {stars.map((star, i) => (
            <span
              key={i}
              className="absolute text-lg"
              style={{
                left: `${star.left}%`,
                top: '-20px',
                color: '#fbbf24',
                animation: `celebrate ${star.duration}s ease-out ${star.delay}s forwards`,
              }}
            >
              {star.symbol}
            </span>
          ))}
          <style>{`
            @keyframes celebrate {
              0% { transform: translateY(0) rotate(0deg); opacity: 1; }
              100% { transform: translateY(400px) rotate(720deg); opacity: 0; }
            }
          `}</style>
        </div>
      )}
      <h2 className="text-3xl font-bold text-white">Quiz Complete!</h2>
      <div className="bg-slate-800 rounded-xl p-8">
        <p className="text-6xl font-bold mb-4" style={{ color: pct >= 70 ? '#22c55e' : '#ef4444' }}>
          {pct}%
        </p>
        <p className="text-xl text-slate-300">
          {score} / {QUIZ_LENGTH} correct
        </p>
        <p className="text-slate-400 mt-2">
          {pct >= 90 ? 'Excellent! You\'ve mastered this!' :
           pct >= 70 ? 'Good job! Keep practicing to improve.' :
           'Keep at it! Try practicing more before retaking the quiz.'}
        </p>
      </div>
      <div className="flex justify-center gap-3">
        <button
          onClick={onComplete}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function QuizHeader({ questionNum, score }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Quiz</h2>
        <div className="flex items-center gap-4">
          <span className="text-slate-400">{questionNum} / {QUIZ_LENGTH}</span>
          <span className="text-green-400 font-medium">{score} correct</span>
        </div>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all"
          style={{ width: `${(questionNum / QUIZ_LENGTH) * 100}%` }}
        />
      </div>
    </>
  );
}

function NoteIdentifyQuiz({ lesson, onComplete }) {
  const [question, setQuestion] = useState(() => generateNoteIdentifyQuestion());
  const [questionNum, setQuestionNum] = useState(1);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [answered, setAnswered] = useState(false);
  const [clickedNote, setClickedNote] = useState(null);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [finished, setFinished] = useState(false);

  function handleKeyClick(noteName) {
    if (answered) return;
    setClickedNote(noteName);
    setAnswered(true);

    const clickedLetter = noteName.replace(/\d/, '');
    const correct = clickedLetter === question.noteLetter;
    setWasCorrect(correct);
    if (correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }

    reviewItem(`${lesson.id}:note:${question.noteLetter}`, correct ? 5 : 1);
    playNote(noteName);
  }

  function handleNext() {
    if (questionNum >= QUIZ_LENGTH) {
      setFinished(true);
      markLessonPhaseComplete(lesson.id, 'quiz');
      updateStreak();
      const finalScore = scoreRef.current;
      saveQuizResult(lesson.id, { score: finalScore, total: QUIZ_LENGTH, percentage: Math.round((finalScore / QUIZ_LENGTH) * 100) });
      return;
    }
    setQuestion(generateNoteIdentifyQuestion());
    setQuestionNum(prev => prev + 1);
    setAnswered(false);
    setClickedNote(null);
    setWasCorrect(false);
  }

  if (finished) return <QuizComplete score={score} onComplete={onComplete} />;

  const highlights = {};
  if (answered) {
    highlights[question.targetNote] = { type: 'correct', label: question.noteLetter };
    if (clickedNote && clickedNote !== question.targetNote) {
      highlights[clickedNote] = { type: 'incorrect', label: clickedNote.replace(/\d/, '') };
    }
  }

  return (
    <div className="space-y-6">
      <QuizHeader questionNum={questionNum} score={score} />
      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-1">
          Find the note <span className="text-indigo-400 text-2xl font-bold">{question.noteLetter}</span> on the piano
        </p>
        <p className="text-slate-400 text-sm">Click the correct key</p>
      </div>
      <Piano highlights={highlights} onKeyClick={handleKeyClick} />
      {answered && (
        <div className="space-y-3">
          <p className={`text-center text-lg font-medium ${wasCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {wasCorrect ? 'Correct!' : `That was ${clickedNote?.replace(/\d/, '')} — the right answer is ${question.noteLetter}`}
          </p>
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              {questionNum >= QUIZ_LENGTH ? 'See Results' : 'Next Question'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function OctaveFindQuiz({ lesson, onComplete }) {
  const [question, setQuestion] = useState(() => generateOctaveFindQuestion());
  const [questionNum, setQuestionNum] = useState(1);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [answered, setAnswered] = useState(false);
  const [clickedNote, setClickedNote] = useState(null);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [finished, setFinished] = useState(false);

  function handleKeyClick(noteName) {
    if (answered) return;
    setClickedNote(noteName);
    setAnswered(true);

    const correct = noteName === question.targetNote;
    setWasCorrect(correct);
    if (correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }

    reviewItem(`${lesson.id}:octave:${question.noteLetter}`, correct ? 5 : 1);
    playSequence([question.sourceNote, noteName], 0.5);
  }

  function handlePlaySource() {
    playNote(question.sourceNote);
  }

  function handleNext() {
    if (questionNum >= QUIZ_LENGTH) {
      setFinished(true);
      markLessonPhaseComplete(lesson.id, 'quiz');
      updateStreak();
      const finalScore = scoreRef.current;
      saveQuizResult(lesson.id, { score: finalScore, total: QUIZ_LENGTH, percentage: Math.round((finalScore / QUIZ_LENGTH) * 100) });
      return;
    }
    setQuestion(generateOctaveFindQuestion());
    setQuestionNum(prev => prev + 1);
    setAnswered(false);
    setClickedNote(null);
    setWasCorrect(false);
  }

  if (finished) return <QuizComplete score={score} onComplete={onComplete} />;

  const highlights = {};
  highlights[question.sourceNote] = { type: 'root', label: `${question.noteLetter} (given)` };
  if (answered) {
    highlights[question.targetNote] = { type: 'correct', label: `${question.noteLetter} (octave)` };
    if (clickedNote && clickedNote !== question.targetNote) {
      highlights[clickedNote] = { type: 'incorrect', label: clickedNote.replace(/\d/, '') };
    }
  }

  return (
    <div className="space-y-6">
      <QuizHeader questionNum={questionNum} score={score} />
      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-1">
          Click the note one octave {question.direction}{' '}
          <span className="text-indigo-400 font-bold">{question.sourceNote}</span>
        </p>
        <p className="text-slate-400 text-sm">The highlighted key is your starting note</p>
      </div>
      <div className="flex justify-center">
        <button
          onClick={handlePlaySource}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Play Starting Note
        </button>
      </div>
      <Piano highlights={highlights} onKeyClick={handleKeyClick} />
      {answered && (
        <div className="space-y-3">
          <p className={`text-center text-lg font-medium ${wasCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {wasCorrect ? 'Correct!' : `The octave ${question.direction} ${question.sourceNote} is ${question.targetNote}`}
          </p>
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              {questionNum >= QUIZ_LENGTH ? 'See Results' : 'Next Question'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function IntervalChordQuiz({ lesson, onComplete }) {
  const isChordLesson = lesson.type === 'chords';

  const generateQuestion = useCallback(() => {
    if (isChordLesson) {
      return generateChordQuestion(lesson.chordTypes);
    }
    return generateIntervalQuestion(lesson.intervals);
  }, [lesson, isChordLesson]);

  function buildChoices() {
    if (isChordLesson) {
      const allTypes = Object.keys(CHORD_TYPES);
      const c = lesson.chordTypes.map(key => ({ key, label: CHORD_TYPES[key].name }));
      if (c.length < MIN_CHOICES) {
        const distractors = allTypes
          .filter(k => !lesson.chordTypes.includes(k))
          .sort(() => Math.random() - 0.5)
          .slice(0, MIN_CHOICES - c.length)
          .map(key => ({ key, label: CHORD_TYPES[key].name }));
        c.push(...distractors);
      }
      return c.sort(() => Math.random() - 0.5);
    }
    const allIntervals = Object.keys(INTERVAL_NAMES).map(Number);
    const c = lesson.intervals.map(s => ({ key: s, label: getIntervalName(s) }));
    if (c.length < MIN_CHOICES) {
      const distractors = allIntervals
        .filter(s => !lesson.intervals.includes(s))
        .sort(() => Math.random() - 0.5)
        .slice(0, MIN_CHOICES - c.length)
        .map(s => ({ key: s, label: getIntervalName(s) }));
      c.push(...distractors);
    }
    return c.sort(() => Math.random() - 0.5);
  }

  const [question, setQuestion] = useState(() => generateQuestion());
  const [choices, setChoices] = useState(() => buildChoices());
  const [questionNum, setQuestionNum] = useState(1);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [finished, setFinished] = useState(false);
  const [playbackMode, setPlaybackMode] = useState('melodic');

  function handlePlay() {
    if (isChordLesson) {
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

    const correctKey = isChordLesson ? question.typeKey : question.interval;
    const correct = choiceKey === correctKey;
    if (correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }

    reviewItem(`${lesson.id}:${isChordLesson ? question.typeKey : question.interval}`, correct ? 5 : 1);
    handlePlay();
  }

  function getHighlights() {
    if (!answered) return {};
    if (isChordLesson) {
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
    if (questionNum >= QUIZ_LENGTH) {
      setFinished(true);
      markLessonPhaseComplete(lesson.id, 'quiz');
      updateStreak();
      const finalScore = scoreRef.current;
      saveQuizResult(lesson.id, { score: finalScore, total: QUIZ_LENGTH, percentage: Math.round((finalScore / QUIZ_LENGTH) * 100) });
      return;
    }
    setQuestion(generateQuestion());
    setChoices(buildChoices());
    setQuestionNum(prev => prev + 1);
    setAnswered(false);
    setSelectedAnswer(null);
  }

  if (finished) return <QuizComplete score={score} onComplete={onComplete} />;

  const correctKey = isChordLesson ? question.typeKey : question.interval;

  return (
    <div className="space-y-6">
      <QuizHeader questionNum={questionNum} score={score} />
      {!isChordLesson && (
        <div className="flex items-center justify-center gap-3">
          <div className="flex bg-slate-700 rounded-lg overflow-hidden text-xs">
            <button
              onClick={() => setPlaybackMode('melodic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'melodic' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Melodic
            </button>
            <button
              onClick={() => setPlaybackMode('harmonic')}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${playbackMode === 'harmonic' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Harmonic
            </button>
          </div>
          <span className="text-slate-500 text-xs">{playbackMode === 'melodic' ? 'Notes played one after another' : 'Notes played simultaneously'}</span>
        </div>
      )}
      <div className="bg-slate-800 rounded-xl p-6">
        <p className="text-xl text-white font-medium mb-1">{isChordLesson ? 'What chord is being played?' : 'What interval is being played?'}</p>
        <p className="text-slate-400 text-sm">Root note: {question.root.replace(/\d/, '')}</p>
      </div>
      <div className="flex justify-center">
        <button
          onClick={handlePlay}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium text-lg transition-colors cursor-pointer"
        >
          {answered ? 'Play Again' : (isChordLesson ? 'Play Chord' : 'Play Interval')}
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
              className={`px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default ${btnClass}`}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="space-y-3">
          <p className={`text-center text-lg font-medium ${selectedAnswer === correctKey ? 'text-green-400' : 'text-red-400'}`}>
            {selectedAnswer === correctKey
              ? 'Correct!'
              : `That was ${isChordLesson ? CHORD_TYPES[correctKey].name : getIntervalName(correctKey)}`}
          </p>
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              {questionNum >= QUIZ_LENGTH ? 'See Results' : 'Next Question'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuizPhase({ lesson, onComplete }) {
  if (lesson.quizType === 'note-identify') {
    return <NoteIdentifyQuiz lesson={lesson} onComplete={onComplete} />;
  }
  if (lesson.quizType === 'octave-find') {
    return <OctaveFindQuiz lesson={lesson} onComplete={onComplete} />;
  }
  return <IntervalChordQuiz lesson={lesson} onComplete={onComplete} />;
}
