import { describe, it, expect } from 'vitest';
import {
  modules,
  NOTE_NAMES,
  INTERVAL_NAMES,
  CHORD_TYPES,
  SCALE_TYPES,
  noteToMidi,
  midiToNote,
  getIntervalName,
  getLessonById,
  generateIntervalQuestion,
  generateChordQuestion,
  generateNoteIdentifyQuestion,
  generateOctaveFindQuestion,
} from '../data/curriculum';

describe('curriculum data integrity', () => {
  it('has correct module and lesson counts', () => {
    expect(modules).toHaveLength(17);
    const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
    expect(totalLessons).toBe(45);
  });

  it('has 12 note names', () => {
    expect(NOTE_NAMES).toHaveLength(12);
    expect(NOTE_NAMES[0]).toBe('C');
    expect(NOTE_NAMES[11]).toBe('B');
  });

  it('has 13 interval names (0-12)', () => {
    for (let i = 0; i <= 12; i++) {
      expect(INTERVAL_NAMES[i]).toBeDefined();
    }
  });

  it('has chord types with valid intervals', () => {
    for (const [, chord] of Object.entries(CHORD_TYPES)) {
      expect(chord.name).toBeTruthy();
      expect(Array.isArray(chord.intervals)).toBe(true);
      expect(chord.intervals[0]).toBe(0);
      chord.intervals.forEach(i => {
        expect(typeof i).toBe('number');
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThanOrEqual(12);
      });
    }
  });

  it('has scale types with valid intervals', () => {
    for (const [, scale] of Object.entries(SCALE_TYPES)) {
      expect(scale.name).toBeTruthy();
      expect(Array.isArray(scale.intervals)).toBe(true);
      expect(scale.intervals[0]).toBe(0);
    }
  });

  it('has all lesson IDs unique', () => {
    const ids = new Set();
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        expect(ids.has(lesson.id)).toBe(false);
        ids.add(lesson.id);
      }
    }
  });

  it('has all module IDs unique', () => {
    const ids = modules.map(m => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has valid tier on every module', () => {
    const validTiers = ['Foundations', 'Building Blocks', 'Intermediate', 'Advanced'];
    for (const mod of modules) {
      expect(validTiers).toContain(mod.tier);
    }
  });

  it('has required fields on every lesson', () => {
    for (const mod of modules) {
      expect(mod.title).toBeTruthy();
      expect(mod.description).toBeTruthy();
      expect(Array.isArray(mod.lessons)).toBe(true);
      expect(mod.lessons.length).toBeGreaterThan(0);

      for (const lesson of mod.lessons) {
        expect(lesson.id).toBeTruthy();
        expect(lesson.title).toBeTruthy();
        expect(lesson.description).toBeTruthy();
        expect(lesson.type).toMatch(/^(intervals|chords)$/);
        expect(lesson.learnContent).toBeDefined();
        expect(lesson.learnContent.title).toBeTruthy();
        expect(Array.isArray(lesson.learnContent.paragraphs)).toBe(true);
        expect(lesson.learnContent.paragraphs.length).toBeGreaterThan(0);
        expect(Array.isArray(lesson.learnContent.highlights)).toBe(true);
      }
    }
  });

  it('has valid intervals on interval lessons', () => {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (lesson.type === 'intervals' && !lesson.quizType) {
          expect(Array.isArray(lesson.intervals)).toBe(true);
          expect(lesson.intervals.length).toBeGreaterThan(0);
          lesson.intervals.forEach(i => {
            expect(INTERVAL_NAMES[i]).toBeDefined();
          });
        }
      }
    }
  });

  it('has valid chordTypes on chord lessons', () => {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (lesson.type === 'chords') {
          expect(Array.isArray(lesson.chordTypes)).toBe(true);
          expect(lesson.chordTypes.length).toBeGreaterThan(0);
          lesson.chordTypes.forEach(ct => {
            expect(CHORD_TYPES[ct]).toBeDefined();
          });
        }
      }
    }
  });

  it('has valid highlight note names in learnContent', () => {
    const noteRegex = /^[A-G]#?\d$/;
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        for (const h of lesson.learnContent.highlights) {
          expect(h.note).toMatch(noteRegex);
          expect(h.label).toBeTruthy();
        }
      }
    }
  });

  it('has stepHighlights length matching paragraphs length when present', () => {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        const lc = lesson.learnContent;
        if (lc.stepHighlights) {
          expect(lc.stepHighlights).toHaveLength(lc.paragraphs.length);
        }
      }
    }
  });

  it('has valid note names and labels in all stepHighlights', () => {
    const noteRegex = /^[A-G]#?\d$/;
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        const lc = lesson.learnContent;
        if (lc.stepHighlights) {
          for (let i = 0; i < lc.stepHighlights.length; i++) {
            expect(Array.isArray(lc.stepHighlights[i])).toBe(true);
            for (const h of lc.stepHighlights[i]) {
              expect(h.note).toMatch(noteRegex);
              expect(h.label).toBeTruthy();
            }
          }
        }
      }
    }
  });

  it('has at least one highlight in each step of stepHighlights', () => {
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        const lc = lesson.learnContent;
        if (lc.stepHighlights) {
          for (let i = 0; i < lc.stepHighlights.length; i++) {
            expect(lc.stepHighlights[i].length).toBeGreaterThan(0);
          }
        }
      }
    }
  });
});

describe('Sound & Frequency module', () => {
  const sfModule = modules.find(m => m.id === 'mod-16');

  it('exists in the Foundations tier', () => {
    expect(sfModule).toBeDefined();
    expect(sfModule.tier).toBe('Foundations');
    expect(sfModule.title).toBe('Sound & Frequency');
  });

  it('has 3 lessons', () => {
    expect(sfModule.lessons).toHaveLength(3);
  });

  it('covers vibration, equal temperament, and overtones', () => {
    const titles = sfModule.lessons.map(l => l.title);
    expect(titles).toContain('How Sound Works');
    expect(titles).toContain('Equal Temperament');
    expect(titles).toContain('Overtones & Timbre');
  });

  it('has frequency info in How Sound Works lesson', () => {
    const lesson = sfModule.lessons.find(l => l.id === 'lesson-16-1');
    const text = lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/440\s*Hz/);
    expect(text).toMatch(/frequency/i);
  });
});

describe('Meet the Notes lesson content', () => {
  const lesson = modules[0].lessons[0];

  it('has at least 5 paragraphs', () => {
    expect(lesson.learnContent.paragraphs.length).toBeGreaterThanOrEqual(5);
  });

  it('covers tones and semitones', () => {
    const text = lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/semitone|half step/i);
    expect(text).toMatch(/tone|whole step/i);
  });

  it('mentions E-F and B-C as natural semitones', () => {
    const text = lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/E.*F/);
    expect(text).toMatch(/B.*C/);
  });
});

describe('noteToMidi / midiToNote', () => {
  it('converts C4 to MIDI 60', () => {
    expect(noteToMidi('C4')).toBe(60);
  });

  it('converts A4 to MIDI 69', () => {
    expect(noteToMidi('A4')).toBe(69);
  });

  it('round-trips note names', () => {
    const notes = ['C3', 'D#4', 'F#5', 'A4', 'B3', 'G#3'];
    for (const note of notes) {
      expect(midiToNote(noteToMidi(note))).toBe(note);
    }
  });

  it('returns null for invalid note names', () => {
    expect(noteToMidi('X9')).toBeNull();
    expect(noteToMidi('')).toBeNull();
  });
});

describe('getIntervalName', () => {
  it('returns known interval names', () => {
    expect(getIntervalName(0)).toBe('Unison');
    expect(getIntervalName(7)).toBe('Perfect 5th');
    expect(getIntervalName(12)).toBe('Octave');
  });

  it('returns fallback for unknown intervals', () => {
    expect(getIntervalName(15)).toBe('15 semitones');
  });
});

describe('getLessonById', () => {
  it('finds existing lessons', () => {
    const result = getLessonById('lesson-1-1');
    expect(result).not.toBeNull();
    expect(result.lesson.id).toBe('lesson-1-1');
    expect(result.module.id).toBe('mod-1');
  });

  it('returns null for nonexistent lessons', () => {
    expect(getLessonById('nonexistent')).toBeNull();
  });
});

describe('generateIntervalQuestion', () => {
  it('generates a valid question', () => {
    const q = generateIntervalQuestion([7]);
    expect(q.root).toBeTruthy();
    expect(q.target).toBeTruthy();
    expect(q.interval).toBe(7);
    expect(q.intervalName).toBe('Perfect 5th');

    const rootMidi = noteToMidi(q.root);
    const targetMidi = noteToMidi(q.target);
    expect(targetMidi - rootMidi).toBe(7);
  });

  it('respects root range', () => {
    for (let i = 0; i < 20; i++) {
      const q = generateIntervalQuestion([3], ['C4', 'E4']);
      const rootMidi = noteToMidi(q.root);
      expect(rootMidi).toBeGreaterThanOrEqual(noteToMidi('C4'));
      expect(rootMidi).toBeLessThanOrEqual(noteToMidi('E4') - 3);
    }
  });

  it('handles large intervals without crashing', () => {
    const q = generateIntervalQuestion([12], ['C4', 'C5']);
    expect(q.root).toBeTruthy();
    expect(q.target).toBeTruthy();
  });

  it('handles case where maxMidi equals minMidi', () => {
    const q = generateIntervalQuestion([12], ['C4', 'C5']);
    const rootMidi = noteToMidi(q.root);
    expect(rootMidi).toBe(noteToMidi('C4'));
  });
});

describe('generateChordQuestion', () => {
  it('generates a valid chord question', () => {
    const q = generateChordQuestion(['major']);
    expect(q.root).toBeTruthy();
    expect(q.typeKey).toBe('major');
    expect(q.typeName).toBe('Major');
    expect(q.notes).toHaveLength(3);

    const rootMidi = noteToMidi(q.root);
    expect(noteToMidi(q.notes[0])).toBe(rootMidi);
    expect(noteToMidi(q.notes[1])).toBe(rootMidi + 4);
    expect(noteToMidi(q.notes[2])).toBe(rootMidi + 7);
  });

  it('picks from provided chord types', () => {
    const types = ['major', 'minor'];
    for (let i = 0; i < 20; i++) {
      const q = generateChordQuestion(types);
      expect(types).toContain(q.typeKey);
    }
  });
});

describe('generateNoteIdentifyQuestion', () => {
  it('generates a valid question', () => {
    const q = generateNoteIdentifyQuestion();
    expect(q.targetNote).toMatch(/^[A-G]#?[34]$/);
    expect(q.noteLetter).toBeTruthy();
    expect(q.targetNote.startsWith(q.noteLetter)).toBe(true);
  });
});

describe('Harmonic & Melodic Minor scales', () => {
  it('has harmonic_minor in SCALE_TYPES', () => {
    expect(SCALE_TYPES.harmonic_minor).toBeDefined();
    expect(SCALE_TYPES.harmonic_minor.name).toBe('Harmonic Minor');
    expect(SCALE_TYPES.harmonic_minor.intervals).toEqual([0, 2, 3, 5, 7, 8, 11]);
  });

  it('has melodic_minor in SCALE_TYPES', () => {
    expect(SCALE_TYPES.melodic_minor).toBeDefined();
    expect(SCALE_TYPES.melodic_minor.name).toBe('Melodic Minor');
    expect(SCALE_TYPES.melodic_minor.intervals).toEqual([0, 2, 3, 5, 7, 9, 11]);
  });

  it('has harmonic minor lesson in scales module', () => {
    const result = getLessonById('lesson-11-4');
    expect(result).not.toBeNull();
    expect(result.lesson.title).toBe('Harmonic Minor Scale');
    expect(result.module.id).toBe('mod-11');
    const text = result.lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/raised 7th/i);
  });

  it('has melodic minor lesson in scales module', () => {
    const result = getLessonById('lesson-11-5');
    expect(result).not.toBeNull();
    expect(result.lesson.title).toBe('Melodic Minor Scale');
    expect(result.module.id).toBe('mod-11');
    const text = result.lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/6th/i);
  });
});

describe('Blues scale', () => {
  it('has blues in SCALE_TYPES', () => {
    expect(SCALE_TYPES.blues).toBeDefined();
    expect(SCALE_TYPES.blues.name).toBe('Blues Scale');
    expect(SCALE_TYPES.blues.intervals).toEqual([0, 3, 5, 6, 7, 10]);
  });

  it('has blues scale lesson in scales module', () => {
    const result = getLessonById('lesson-11-6');
    expect(result).not.toBeNull();
    expect(result.lesson.title).toBe('The Blues Scale');
    expect(result.module.id).toBe('mod-11');
    const text = result.lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/blue note/i);
  });
});

describe('Diatonic Chords module', () => {
  const dcModule = modules.find(m => m.id === 'mod-17');

  it('exists in the Advanced tier', () => {
    expect(dcModule).toBeDefined();
    expect(dcModule.tier).toBe('Advanced');
    expect(dcModule.title).toBe('Diatonic Chords');
  });

  it('has 3 lessons', () => {
    expect(dcModule.lessons).toHaveLength(3);
  });

  it('covers major scale chords, progressions, and minor key harmony', () => {
    const titles = dcModule.lessons.map(l => l.title);
    expect(titles).toContain('Chords from the Major Scale');
    expect(titles).toContain('Diatonic Chord Progressions');
    expect(titles).toContain('Minor Key Harmony');
  });

  it('mentions roman numeral notation', () => {
    const lesson = getLessonById('lesson-17-1');
    const text = lesson.lesson.learnContent.paragraphs.join(' ');
    expect(text).toMatch(/I-ii-iii-IV-V-vi-vii/);
  });

  it('all lessons are chord type', () => {
    for (const lesson of dcModule.lessons) {
      expect(lesson.type).toBe('chords');
      expect(Array.isArray(lesson.chordTypes)).toBe(true);
    }
  });
});

describe('generateOctaveFindQuestion', () => {
  it('generates a valid question with different octaves', () => {
    for (let i = 0; i < 20; i++) {
      const q = generateOctaveFindQuestion();
      expect(q.sourceNote).toBeTruthy();
      expect(q.targetNote).toBeTruthy();
      expect(q.noteLetter).toBeTruthy();
      expect(q.direction).toMatch(/^(above|below)$/);

      const sourceOctave = parseInt(q.sourceNote.slice(-1));
      const targetOctave = parseInt(q.targetNote.slice(-1));
      expect(Math.abs(targetOctave - sourceOctave)).toBe(1);
      expect(q.sourceNote.slice(0, -1)).toBe(q.targetNote.slice(0, -1));
    }
  });
});
