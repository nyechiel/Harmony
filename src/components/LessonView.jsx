import { useState, useRef } from 'react';
import LearnPhase from './LearnPhase';
import PracticePhase from './PracticePhase';
import QuizPhase from './QuizPhase';
import { getLessonProgress } from '../utils/storage';


const PHASES = ['learn', 'practice', 'quiz'];
const PHASE_LABELS = { learn: 'Learn', practice: 'Practice', quiz: 'Quiz' };

export default function LessonView({ lesson, moduleName, initialPhase, onBack, onComplete }) {
  const progress = getLessonProgress(lesson.id);

  const startPhase = initialPhase || (progress.learn ? (progress.practice ? 'quiz' : 'practice') : 'learn');
  const [phase, setPhase] = useState(startPhase);
  const sessionStart = useRef(Date.now());
  const [summaryTime, setSummaryTime] = useState(null);

  function handlePhaseComplete() {
    const currentIdx = PHASES.indexOf(phase);
    if (currentIdx < PHASES.length - 1) {
      setPhase(PHASES[currentIdx + 1]);
    } else {
      const elapsed = Math.round((Date.now() - sessionStart.current) / 1000);
      setSummaryTime(elapsed);
    }
  }

  if (summaryTime !== null) {
    const minutes = Math.floor(summaryTime / 60);
    const seconds = summaryTime % 60;
    const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    return (
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-6 py-12">
          <h2 className="text-3xl font-bold text-white">Lesson Complete!</h2>
          <div className="bg-slate-800 rounded-xl p-8 space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold text-indigo-400">{timeStr}</p>
                <p className="text-slate-400 text-sm">Time spent</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-400">3/3</p>
                <p className="text-slate-400 text-sm">Phases completed</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm pt-2">
              {lesson.title} — {moduleName}
            </p>
          </div>
          <button
            onClick={onComplete}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            ← Back
          </button>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400 text-sm">{moduleName}</span>
        </div>
        <a
          href="/?view=reference"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
        >
          Reference Card
        </a>
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">{lesson.title}</h1>
      <p className="text-slate-400 mb-6">{lesson.description}</p>

      <div className="flex gap-1 mb-8">
        {PHASES.map((p) => {
          const isCurrent = p === phase;
          const isComplete = getLessonProgress(lesson.id)[p];
          return (
            <button
              key={p}
              onClick={() => setPhase(p)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-indigo-600 text-white'
                  : isComplete
                    ? 'bg-green-900/30 text-green-400'
                    : 'bg-slate-800 text-slate-400'
              }`}
            >
              {PHASE_LABELS[p]}
              {isComplete && !isCurrent && ' ✓'}
            </button>
          );
        })}
      </div>

      {phase === 'learn' && (
        <LearnPhase lesson={lesson} onComplete={handlePhaseComplete} />
      )}
      {phase === 'practice' && (
        <PracticePhase lesson={lesson} onComplete={handlePhaseComplete} />
      )}
      {phase === 'quiz' && (
        <QuizPhase lesson={lesson} onComplete={handlePhaseComplete} />
      )}
    </div>
  );
}
