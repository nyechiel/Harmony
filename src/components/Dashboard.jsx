import { useState } from 'react';
import { modules, getLessonById, INTERVAL_NAMES, CHORD_TYPES } from '../data/curriculum';
import { getLessonProgress, getStreak, getQuizHistory } from '../utils/storage';
import { getWeakItems, clearWeakItem, clearWeakItems } from '../utils/spacedRepetition';

function ModuleCard({ mod, onSelectLesson }) {
  const [expanded, setExpanded] = useState(false);
  const completedInMod = mod.lessons.filter(l => getLessonProgress(l.id).quiz).length;
  const modTotal = mod.lessons.length;

  return (
    <div className="bg-slate-800 rounded-xl">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className={`text-sm transition-transform ${expanded ? 'rotate-90' : ''}`}>
            ▶
          </span>
          <div>
            <h3 className="text-white font-medium">{mod.title}</h3>
            <p className="text-slate-400 text-sm">{mod.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-20 bg-slate-600 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full transition-all ${completedInMod === modTotal ? 'bg-green-500' : 'bg-indigo-500'}`}
              style={{ width: `${modTotal > 0 ? (completedInMod / modTotal) * 100 : 0}%` }}
            />
          </div>
          <span className="text-slate-400 text-sm">{completedInMod}/{modTotal}</span>
        </div>
      </button>
      {expanded && (
        <div className="px-4 pb-4 space-y-2">
          {mod.lessons.map((lesson) => {
            const progress = getLessonProgress(lesson.id);
            const quizHistory = getQuizHistory(lesson.id);
            const lastQuiz = quizHistory[quizHistory.length - 1];
            const isComplete = progress.quiz;
            return (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    isComplete ? 'bg-green-600 text-white' :
                    progress.learn ? 'bg-indigo-600 text-white' :
                    'bg-slate-600 text-slate-300'
                  }`}>
                    {isComplete ? '✓' : progress.practice ? '◉' : progress.learn ? '◎' : '○'}
                  </span>
                  <span className="text-slate-200 text-sm">{lesson.title}</span>
                </div>
                {lastQuiz && (
                  <span className={`text-xs font-medium ${
                    lastQuiz.percentage >= 70 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {lastQuiz.percentage}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Dashboard({ onSelectLesson, onStartQuickDrill, onStartEarTraining, onOpenReference }) {
  const streak = getStreak();
  const [weakItems, setWeakItems] = useState(() => getWeakItems(5));

  function handleClearOne(itemId) {
    clearWeakItem(itemId);
    setWeakItems(prev => prev.filter(i => i.id !== itemId));
  }

  function handleClearWeak() {
    clearWeakItems();
    setWeakItems([]);
  }

  function getNextLesson() {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        const progress = getLessonProgress(lesson.id);
        if (!progress.quiz) return { lesson, module: mod };
      }
    }
    return null;
  }

  function findLessonForChord(chordKey) {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (lesson.chordTypes?.includes(chordKey)) return lesson;
      }
    }
    return null;
  }

  function findLessonForInterval(interval) {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (lesson.intervals?.includes(interval) && !lesson.quizType) return lesson;
      }
    }
    return null;
  }

  function parseWeakItem(id) {
    const firstColon = id.indexOf(':');
    const lessonId = id.slice(0, firstColon);
    const itemKey = id.slice(firstColon + 1);
    let label;
    let lesson = null;

    if (itemKey.startsWith('chord:')) {
      const chordKey = itemKey.slice(6);
      label = CHORD_TYPES[chordKey]?.name || chordKey;
      lesson = findLessonForChord(chordKey);
    } else if (itemKey.startsWith('interval:')) {
      const iv = parseInt(itemKey.slice(9));
      label = (!isNaN(iv) && INTERVAL_NAMES[iv]) ? INTERVAL_NAMES[iv] : itemKey.slice(9);
      lesson = findLessonForInterval(iv);
    } else if (itemKey.startsWith('note:')) {
      label = `Note ${itemKey.slice(5)}`;
      lesson = getLessonById(lessonId)?.lesson || null;
    } else if (itemKey.startsWith('octave:')) {
      label = `Octave ${itemKey.slice(7)}`;
      lesson = getLessonById(lessonId)?.lesson || null;
    } else {
      const num = parseInt(itemKey);
      if (!isNaN(num) && INTERVAL_NAMES[num]) {
        label = INTERVAL_NAMES[num];
        lesson = findLessonForInterval(num) || getLessonById(lessonId)?.lesson || null;
      } else if (CHORD_TYPES[itemKey]) {
        label = CHORD_TYPES[itemKey].name;
        lesson = findLessonForChord(itemKey) || getLessonById(lessonId)?.lesson || null;
      } else {
        label = itemKey;
        lesson = getLessonById(lessonId)?.lesson || null;
      }
    }

    return { label, lesson };
  }

  const next = getNextLesson();
  const totalCompleted = modules.reduce((sum, mod) =>
    sum + mod.lessons.filter(l => getLessonProgress(l.id).quiz).length, 0
  );
  const hasDrillableLessons = modules.some(mod =>
    mod.lessons.some(l =>
      getLessonProgress(l.id).quiz &&
      (l.type === 'intervals' || l.type === 'chords') &&
      !l.quizType
    )
  );
  const totalLessons = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);

  const tierOrder = [];
  const tierMap = {};
  for (const mod of modules) {
    const tier = mod.tier || 'Other';
    if (!tierMap[tier]) {
      tierMap[tier] = [];
      tierOrder.push(tier);
    }
    tierMap[tier].push(mod);
  }
  const tiers = tierOrder.map(tier => ({ tier, tierModules: tierMap[tier] }));

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Harmony</h1>
        <p className="text-slate-400">Piano intervals & chords trainer</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-indigo-400">{streak.current}</p>
          <p className="text-slate-400 text-sm">Day streak</p>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-green-400">{totalCompleted}</p>
          <p className="text-slate-400 text-sm">Lessons done</p>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-violet-400">{totalLessons - totalCompleted}</p>
          <p className="text-slate-400 text-sm">Remaining</p>
        </div>
      </div>

      {next && (
        <div className="mb-8">
          <button
            onClick={() => onSelectLesson(next.lesson)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl p-6 text-left transition-colors cursor-pointer"
          >
            <p className="text-sm text-indigo-200 mb-1">Continue learning</p>
            <p className="text-xl font-bold">{next.lesson.title}</p>
            <p className="text-indigo-200 text-sm mt-1">{next.module.title} — {next.lesson.description}</p>
          </button>
        </div>
      )}

      {hasDrillableLessons && (
        <div className="mb-8">
          <button
            onClick={onStartQuickDrill}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white rounded-xl p-6 text-left transition-colors cursor-pointer"
          >
            <p className="text-sm text-violet-200 mb-1">Quick Drill</p>
            <p className="text-xl font-bold">Random review from all completed lessons</p>
            <p className="text-violet-200 text-sm mt-1">Great for a quick 5-minute session</p>
          </button>
        </div>
      )}

      <div className="mb-8">
        <button
          onClick={onStartEarTraining}
          className="w-full bg-amber-600 hover:bg-amber-500 text-white rounded-xl p-6 text-left transition-colors cursor-pointer"
        >
          <p className="text-sm text-amber-200 mb-1">Ear Training</p>
          <p className="text-xl font-bold">Identify intervals & chords by ear</p>
          <p className="text-amber-200 text-sm mt-1">No visual hints — pure listening practice</p>
        </button>
      </div>

      {weakItems.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-white">Areas to improve</h2>
            <button
              onClick={handleClearWeak}
              className="text-slate-500 hover:text-slate-300 text-xs transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-500 text-xs mb-3">Items you've missed or only answered correctly once. Click to review, or they'll clear after a couple of correct answers.</p>
            <div className="flex flex-wrap gap-2">
              {weakItems.map(item => {
                const { label, lesson } = parseWeakItem(item.id);
                return (
                  <div key={item.id} className="group relative">
                    <button
                      onClick={() => lesson && onSelectLesson(lesson, 'quiz')}
                      disabled={!lesson}
                      className={`px-3 py-1.5 pr-6 rounded-lg text-sm transition-colors ${
                        lesson
                          ? 'bg-red-900/30 text-red-400 hover:bg-red-900/50 cursor-pointer'
                          : 'bg-slate-700/30 text-slate-500 cursor-default'
                      }`}
                    >
                      {label}
                    </button>
                    <button
                      onClick={() => handleClearOne(item.id)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-red-400/60 hover:text-red-300 text-xs w-4 h-4 flex items-center justify-center transition-opacity cursor-pointer"
                      aria-label={`Dismiss ${label}`}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={onOpenReference}
        className="w-full flex items-center justify-between mb-8 px-4 py-2.5 border border-dashed border-slate-600 hover:border-indigo-400 rounded-lg text-sm transition-colors cursor-pointer bg-indigo-950/20 hover:bg-indigo-950/30"
      >
        <span className="text-slate-400">Reference Card — intervals, chords & scales</span>
        <span className="text-slate-500">→</span>
      </button>

      {tiers.map(({ tier, tierModules }) => {
        const tierCompleted = tierModules.reduce((sum, mod) =>
          sum + mod.lessons.filter(l => getLessonProgress(l.id).quiz).length, 0
        );
        const tierTotal = tierModules.reduce((sum, mod) => sum + mod.lessons.length, 0);
        return (
          <div key={tier} className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white">{tier}</h2>
              <span className="text-slate-500 text-sm">{tierCompleted}/{tierTotal} lessons</span>
            </div>
            <div className="space-y-3">
              {tierModules.map((mod) => (
                <ModuleCard key={mod.id} mod={mod} onSelectLesson={onSelectLesson} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
