import { describe, it, expect, beforeEach } from 'vitest';
import {
  loadState,
  saveState,
  markLessonPhaseComplete,
  getLessonProgress,
  saveQuizResult,
  getQuizHistory,
  updateStreak,
  getStreak,
} from '../utils/storage';

const freshState = {
  currentLessonId: null,
  completedLessons: {},
  quizResults: {},
  spacedRepetition: {},
  streak: { current: 0, lastDate: null },
  totalPracticeTime: 0,
};

beforeEach(() => {
  saveState({ ...freshState });
});

describe('loadState / saveState', () => {
  it('returns default state when empty', () => {
    const state = loadState();
    expect(state.currentLessonId).toBeNull();
    expect(state.completedLessons).toEqual({});
    expect(state.quizResults).toEqual({});
    expect(state.streak.current).toBe(0);
  });

  it('round-trips state', () => {
    const state = loadState();
    state.currentLessonId = 'lesson-1-1';
    saveState(state);
    const loaded = loadState();
    expect(loaded.currentLessonId).toBe('lesson-1-1');
  });

  it('recovers from corrupted storage', () => {
    localStorage.setItem('harmony-app-state', 'not-json');
    const state = loadState();
    expect(state.currentLessonId).toBeNull();
  });
});

describe('markLessonPhaseComplete / getLessonProgress', () => {
  it('marks phases complete', () => {
    markLessonPhaseComplete('lesson-1-1', 'learn');
    const progress = getLessonProgress('lesson-1-1');
    expect(progress.learn).toBe(true);
    expect(progress.practice).toBeUndefined();
  });

  it('preserves existing phases', () => {
    markLessonPhaseComplete('lesson-1-1', 'learn');
    markLessonPhaseComplete('lesson-1-1', 'practice');
    const progress = getLessonProgress('lesson-1-1');
    expect(progress.learn).toBe(true);
    expect(progress.practice).toBe(true);
  });

  it('returns empty object for unknown lessons', () => {
    expect(getLessonProgress('nonexistent')).toEqual({});
  });
});

describe('saveQuizResult / getQuizHistory', () => {
  it('saves and retrieves quiz results', () => {
    saveQuizResult('lesson-1-1', { score: 8, total: 10, percentage: 80 });
    const history = getQuizHistory('lesson-1-1');
    expect(history).toHaveLength(1);
    expect(history[0].score).toBe(8);
    expect(history[0].percentage).toBe(80);
    expect(history[0].timestamp).toBeDefined();
  });

  it('appends multiple results', () => {
    saveQuizResult('lesson-append', { score: 5, total: 10, percentage: 50 });
    saveQuizResult('lesson-append', { score: 9, total: 10, percentage: 90 });
    expect(getQuizHistory('lesson-append')).toHaveLength(2);
  });

  it('returns empty array for unknown lessons', () => {
    expect(getQuizHistory('nonexistent')).toEqual([]);
  });
});

describe('updateStreak / getStreak', () => {
  it('starts a new streak', () => {
    const streak = updateStreak();
    expect(streak.current).toBe(1);
    expect(streak.lastDate).toBeTruthy();
  });

  it('does not increment on same day', () => {
    updateStreak();
    const streak = updateStreak();
    expect(streak.current).toBe(1);
  });

  it('increments on consecutive days', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const state = loadState();
    state.streak = { current: 3, lastDate: yesterday };
    saveState(state);

    const streak = updateStreak();
    expect(streak.current).toBe(4);
  });

  it('resets streak after gap', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0];
    const state = loadState();
    state.streak = { current: 5, lastDate: twoDaysAgo };
    saveState(state);

    const streak = updateStreak();
    expect(streak.current).toBe(1);
  });

  it('getStreak returns 0 for stale streaks', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0];
    const state = loadState();
    state.streak = { current: 5, lastDate: twoDaysAgo };
    saveState(state);

    const streak = getStreak();
    expect(streak.current).toBe(0);
  });
});
