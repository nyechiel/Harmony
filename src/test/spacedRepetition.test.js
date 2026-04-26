import { describe, it, expect, beforeEach } from 'vitest';
import { reviewItem, getItemState, getDueItems, getWeakItems } from '../utils/spacedRepetition';
import { saveState } from '../utils/storage';

const freshState = () => ({
  currentLessonId: null,
  completedLessons: {},
  quizResults: {},
  spacedRepetition: {},
  streak: { current: 0, lastDate: null },
  totalPracticeTime: 0,
});

beforeEach(() => {
  saveState(freshState());
});

describe('reviewItem', () => {
  it('initializes a new item on first review', () => {
    const item = reviewItem('test-item', 5);
    expect(item.repetitions).toBe(1);
    expect(item.interval).toBe(1);
    expect(item.easeFactor).toBeGreaterThan(0);
    expect(item.nextReview).toBeGreaterThan(Date.now() - 1000);
  });

  it('increases interval on repeated correct answers', () => {
    const item1 = reviewItem('test-interval', 5);
    const item2 = reviewItem('test-interval', 5);
    expect(item2.interval).toBeGreaterThan(item1.interval);
    expect(item2.repetitions).toBe(2);

    const item3 = reviewItem('test-interval', 5);
    expect(item3.interval).toBeGreaterThan(item2.interval);
    expect(item3.repetitions).toBe(3);
  });

  it('resets on incorrect answer', () => {
    reviewItem('test-reset', 5);
    reviewItem('test-reset', 5);
    const item = reviewItem('test-reset', 1);
    expect(item.repetitions).toBe(0);
    expect(item.interval).toBe(1);
  });

  it('decreases ease factor on poor quality', () => {
    const item1 = reviewItem('test-ease-dec', 5);
    const ease1 = item1.easeFactor;
    const item2 = reviewItem('test-ease-dec', 1);
    expect(item2.easeFactor).toBeLessThan(ease1);
  });

  it('never drops ease factor below minimum', () => {
    let item;
    for (let i = 0; i < 20; i++) {
      item = reviewItem('test-min-ease', 0);
    }
    expect(item.easeFactor).toBeGreaterThanOrEqual(1.3);
  });
});

describe('getItemState', () => {
  it('returns defaults for unknown items', () => {
    const item = getItemState('unknown');
    expect(item.interval).toBe(0);
    expect(item.easeFactor).toBe(2.5);
    expect(item.repetitions).toBe(0);
  });

  it('returns saved state', () => {
    reviewItem('my-item', 5);
    const item = getItemState('my-item');
    expect(item.repetitions).toBe(1);
  });
});

describe('getDueItems', () => {
  it('returns all items when none reviewed', () => {
    const due = getDueItems('lesson-1', [1, 2, 3]);
    expect(due).toEqual([1, 2, 3]);
  });

  it('excludes items with future nextReview', () => {
    reviewItem('lesson-1:1', 5);
    const due = getDueItems('lesson-1', [1, 2]);
    expect(due).toContain(2);
    expect(due).not.toContain(1);
  });
});

describe('getWeakItems', () => {
  it('returns empty when no items reviewed', () => {
    expect(getWeakItems()).toEqual([]);
  });

  it('returns items with low ease factor', () => {
    reviewItem('weak-a', 1);
    reviewItem('weak-b', 5);
    reviewItem('weak-b', 5);
    reviewItem('weak-b', 5);

    const weak = getWeakItems(10);
    const weakIds = weak.map(w => w.id);
    expect(weakIds).toContain('weak-a');
  });

  it('respects limit', () => {
    for (let i = 0; i < 10; i++) {
      reviewItem(`limit-${i}`, 1);
    }
    expect(getWeakItems(3)).toHaveLength(3);
  });
});
