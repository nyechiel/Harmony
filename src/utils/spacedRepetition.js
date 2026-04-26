import { loadState, saveState } from './storage';

// SM-2 inspired algorithm
// Each item has: { interval, easeFactor, repetitions, nextReview }

const DEFAULT_EASE = 2.5;
const MIN_EASE = 1.3;

function getItems() {
  const state = loadState();
  return state.spacedRepetition || {};
}

function saveItems(items) {
  const state = loadState();
  state.spacedRepetition = items;
  saveState(state);
}

export function getItemState(itemId) {
  const items = getItems();
  return items[itemId] || {
    interval: 0,
    easeFactor: DEFAULT_EASE,
    repetitions: 0,
    nextReview: 0,
  };
}

export function reviewItem(itemId, quality) {
  // quality: 0 = total fail, 3 = correct with difficulty, 5 = perfect
  const items = getItems();
  const item = items[itemId] || {
    interval: 0,
    easeFactor: DEFAULT_EASE,
    repetitions: 0,
    nextReview: 0,
  };

  if (quality >= 3) {
    if (item.repetitions === 0) {
      item.interval = 1;
    } else if (item.repetitions === 1) {
      item.interval = 6;
    } else {
      item.interval = Math.round(item.interval * item.easeFactor);
    }
    item.repetitions += 1;
  } else {
    item.repetitions = 0;
    item.interval = 1;
  }

  item.easeFactor = Math.max(
    MIN_EASE,
    item.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  item.nextReview = Date.now() + item.interval * 24 * 60 * 60 * 1000;
  items[itemId] = item;
  saveItems(items);
  return item;
}

export function getDueItems(lessonId, allItemIds) {
  const items = getItems();
  const now = Date.now();
  return allItemIds.filter(id => {
    const key = `${lessonId}:${id}`;
    const item = items[key];
    if (!item) return true; // never reviewed
    return item.nextReview <= now;
  });
}

export function getWeakItems(limit = 5) {
  const items = getItems();
  return Object.entries(items)
    .filter(([, item]) => item.easeFactor < 2.0 || item.repetitions < 2)
    .sort((a, b) => a[1].easeFactor - b[1].easeFactor)
    .slice(0, limit)
    .map(([id, item]) => ({ id, ...item }));
}

export function clearWeakItem(itemId) {
  const items = getItems();
  if (items[itemId]) {
    items[itemId].easeFactor = DEFAULT_EASE;
    items[itemId].repetitions = 2;
    items[itemId].interval = 6;
    items[itemId].nextReview = Date.now() + 6 * 24 * 60 * 60 * 1000;
    saveItems(items);
  }
}

export function clearWeakItems() {
  const items = getItems();
  for (const [, item] of Object.entries(items)) {
    if (item.easeFactor < 2.0 || item.repetitions < 2) {
      item.easeFactor = DEFAULT_EASE;
      item.repetitions = 2;
      item.interval = 6;
      item.nextReview = Date.now() + 6 * 24 * 60 * 60 * 1000;
    }
  }
  saveItems(items);
}
