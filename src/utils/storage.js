const STORAGE_KEY = 'harmony-app-state';

const defaultState = {
  currentLessonId: null,
  completedLessons: {},
  quizResults: {},
  spacedRepetition: {},
  streak: { current: 0, lastDate: null },
  totalPracticeTime: 0,
};

export function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(stored) };
  } catch {
    return { ...defaultState };
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function markLessonPhaseComplete(lessonId, phase) {
  const state = loadState();
  if (!state.completedLessons[lessonId]) {
    state.completedLessons[lessonId] = {};
  }
  state.completedLessons[lessonId][phase] = true;
  saveState(state);
  return state;
}

export function getLessonProgress(lessonId) {
  const state = loadState();
  return state.completedLessons[lessonId] || {};
}

export function saveQuizResult(lessonId, result) {
  const state = loadState();
  if (!state.quizResults[lessonId]) {
    state.quizResults[lessonId] = [];
  }
  state.quizResults[lessonId].push({
    ...result,
    timestamp: Date.now(),
  });
  saveState(state);
  return state;
}

export function getQuizHistory(lessonId) {
  const state = loadState();
  return state.quizResults[lessonId] || [];
}

export function updateStreak() {
  const state = loadState();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (state.streak.lastDate === today) {
    return state.streak;
  } else if (state.streak.lastDate === yesterday) {
    state.streak.current += 1;
  } else {
    state.streak.current = 1;
  }
  state.streak.lastDate = today;
  saveState(state);
  return state.streak;
}

export function getStreak() {
  const state = loadState();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  if (state.streak.lastDate === today || state.streak.lastDate === yesterday) {
    return state.streak;
  }
  return { current: 0, lastDate: state.streak.lastDate };
}
