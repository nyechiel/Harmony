import '@testing-library/jest-dom';

vi.mock('../utils/audio', () => ({
  ensureAudioReady: vi.fn(() => Promise.resolve()),
  playNote: vi.fn(() => Promise.resolve()),
  playNotes: vi.fn(() => Promise.resolve()),
  playSequence: vi.fn(() => Promise.resolve()),
}));

window.speechSynthesis = {
  speak: vi.fn(),
  cancel: vi.fn(),
  speaking: false,
};

window.SpeechSynthesisUtterance = class SpeechSynthesisUtterance {
  constructor(text) {
    this.text = text;
    this.rate = 1;
    this.onend = null;
    this.onerror = null;
  }
};
