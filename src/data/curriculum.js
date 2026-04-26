export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const INTERVAL_NAMES = {
  0: 'Unison',
  1: 'Minor 2nd',
  2: 'Major 2nd',
  3: 'Minor 3rd',
  4: 'Major 3rd',
  5: 'Perfect 4th',
  6: 'Tritone',
  7: 'Perfect 5th',
  8: 'Minor 6th',
  9: 'Major 6th',
  10: 'Minor 7th',
  11: 'Major 7th',
  12: 'Octave',
};

export const INTERVAL_SHORT = {
  0: 'U', 1: 'm2', 2: 'M2', 3: 'm3', 4: 'M3', 5: 'P4',
  6: 'TT', 7: 'P5', 8: 'm6', 9: 'M6', 10: 'm7', 11: 'M7', 12: 'P8',
};

export const CHORD_TYPES = {
  major: { name: 'Major', intervals: [0, 4, 7] },
  minor: { name: 'Minor', intervals: [0, 3, 7] },
  diminished: { name: 'Diminished', intervals: [0, 3, 6] },
  augmented: { name: 'Augmented', intervals: [0, 4, 8] },
  sus2: { name: 'Sus2', intervals: [0, 2, 7] },
  sus4: { name: 'Sus4', intervals: [0, 5, 7] },
  power: { name: 'Power Chord', intervals: [0, 7] },
  major_1st_inv: { name: 'Major 1st Inv.', intervals: [0, 3, 8] },
  major_2nd_inv: { name: 'Major 2nd Inv.', intervals: [0, 5, 9] },
  minor_1st_inv: { name: 'Minor 1st Inv.', intervals: [0, 4, 9] },
  minor_2nd_inv: { name: 'Minor 2nd Inv.', intervals: [0, 5, 8] },
  major7: { name: 'Major 7th', intervals: [0, 4, 7, 11] },
  minor7: { name: 'Minor 7th', intervals: [0, 3, 7, 10] },
  dominant7: { name: 'Dominant 7th', intervals: [0, 4, 7, 10] },
};

export const SCALE_TYPES = {
  major: { name: 'Major Scale', intervals: [0, 2, 4, 5, 7, 9, 11] },
  natural_minor: { name: 'Natural Minor', intervals: [0, 2, 3, 5, 7, 8, 10] },
  pentatonic_major: { name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9] },
  pentatonic_minor: { name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10] },
  harmonic_minor: { name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11] },
  melodic_minor: { name: 'Melodic Minor', intervals: [0, 2, 3, 5, 7, 9, 11] },
  blues: { name: 'Blues Scale', intervals: [0, 3, 5, 6, 7, 10] },
  dorian: { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10] },
  mixolydian: { name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10] },
  phrygian: { name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10] },
  lydian: { name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11] },
  aeolian: { name: 'Aeolian', intervals: [0, 2, 3, 5, 7, 8, 10] },
  locrian: { name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10] },
};

export const modules = [
  {
    id: 'mod-1',
    tier: 'Foundations',
    title: 'The Basics',
    description: 'Notes, unisons, and octaves',
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'Meet the Notes',
        description: 'Learn the 12 notes of the chromatic scale',
        type: 'intervals',
        intervals: [0],
        quizType: 'note-identify',
        learnContent: {
          title: 'The 12 Notes',
          paragraphs: [
            'Western music uses 12 notes that repeat in a pattern called an octave. On a piano, these are the white and black keys.',
            'The white keys are: C, D, E, F, G, A, B. The black keys are the sharps/flats between them: C#, D#, F#, G#, A#.',
            'A semitone (or half step) is the smallest distance between two notes on a piano — one key to the very next key, whether white or black. For example, C to C# is a semitone, and E to F is also a semitone.',
            'A tone (or whole step) equals two semitones — you skip one key in between. C to D is a whole step (skipping C#). Most white keys are a whole step apart, except E–F and B–C, which are only a semitone apart (there is no black key between them).',
            'A unison means playing the same note — zero distance. Press any key and play it again. That\'s a unison.',
          ],
          highlights: [
            { note: 'C4', label: 'C' },
            { note: 'C#4', label: 'C#' },
            { note: 'D4', label: 'D' },
            { note: 'D#4', label: 'D#' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'F#4', label: 'F#' },
            { note: 'G4', label: 'G' },
            { note: 'G#4', label: 'G#' },
            { note: 'A4', label: 'A' },
            { note: 'A#4', label: 'A#' },
            { note: 'B4', label: 'B' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C' }, { note: 'C#4', label: 'C#' },
              { note: 'D4', label: 'D' }, { note: 'D#4', label: 'D#' },
              { note: 'E4', label: 'E' }, { note: 'F4', label: 'F' },
              { note: 'F#4', label: 'F#' }, { note: 'G4', label: 'G' },
              { note: 'G#4', label: 'G#' }, { note: 'A4', label: 'A' },
              { note: 'A#4', label: 'A#' }, { note: 'B4', label: 'B' },
            ],
            [
              { note: 'C4', label: 'C' }, { note: 'D4', label: 'D' },
              { note: 'E4', label: 'E' }, { note: 'F4', label: 'F' },
              { note: 'G4', label: 'G' }, { note: 'A4', label: 'A' },
              { note: 'B4', label: 'B' }, { note: 'C#4', label: 'C#' },
              { note: 'D#4', label: 'D#' }, { note: 'F#4', label: 'F#' },
              { note: 'G#4', label: 'G#' }, { note: 'A#4', label: 'A#' },
            ],
            [
              { note: 'C4', label: 'C' }, { note: 'C#4', label: 'C#' },
              { note: 'E4', label: 'E' }, { note: 'F4', label: 'F' },
            ],
            [
              { note: 'C4', label: 'C' }, { note: 'D4', label: 'D' },
            ],
            [
              { note: 'C4', label: 'C' },
            ],
          ],
        },
      },
      {
        id: 'lesson-1-2',
        title: 'The Octave',
        description: 'The same note, higher or lower',
        type: 'intervals',
        intervals: [0, 12],
        quizType: 'octave-find',
        learnContent: {
          title: 'Octaves',
          paragraphs: [
            'An octave is the distance of 12 semitones — from one note to the next occurrence of the same note.',
            'C to the next C up is one octave. They sound "the same but different" — the higher note vibrates at exactly double the frequency.',
            'Try playing C4 and C5 on your piano. Notice how they sound like the same note at different heights.',
          ],
          highlights: [
            { note: 'C4', label: 'C4' },
            { note: 'C5', label: 'C5' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-16',
    tier: 'Foundations',
    title: 'Sound & Frequency',
    description: 'The physics and math behind musical notes',
    lessons: [
      {
        id: 'lesson-16-1',
        title: 'How Sound Works',
        description: 'Vibrations, frequency, and pitch',
        type: 'intervals',
        intervals: [0],
        quizType: 'note-identify',
        learnContent: {
          title: 'Sound Is Vibration',
          paragraphs: [
            'Sound is vibration. When you press a piano key, a hammer strikes a string that vibrates back and forth. These vibrations travel through the air as pressure waves and reach your ear, where your brain interprets them as sound.',
            'The speed of vibration is called frequency, measured in Hertz (Hz) — cycles per second. The note A4 (the A above middle C) is tuned to exactly 440 Hz. Higher-pitched notes vibrate faster; lower-pitched notes vibrate slower.',
            'Each octave doubles the frequency. A3 is 220 Hz, A4 is 440 Hz, and A5 is 880 Hz. This 2:1 ratio is why notes an octave apart sound like "the same note" — your brain perceives the doubling as a kind of equivalence.',
            'Louder sounds have bigger vibrations (higher amplitude), but the same pitch. A piano key struck hard vibrates wider but at the same frequency as when struck softly.',
          ],
          highlights: [
            { note: 'A3', label: 'A3 (220 Hz)' },
            { note: 'A4', label: 'A4 (440 Hz)' },
            { note: 'A5', label: 'A5 (880 Hz)' },
          ],
          stepHighlights: [
            [{ note: 'A4', label: 'A4' }],
            [{ note: 'A4', label: 'A4 (440 Hz)' }],
            [
              { note: 'A3', label: 'A3 (220 Hz)' },
              { note: 'A4', label: 'A4 (440 Hz)' },
              { note: 'A5', label: 'A5 (880 Hz)' },
            ],
            [{ note: 'A4', label: 'A4 (440 Hz)' }],
          ],
        },
      },
      {
        id: 'lesson-16-2',
        title: 'Equal Temperament',
        description: 'How 12 notes divide the octave',
        type: 'intervals',
        intervals: [0],
        quizType: 'note-identify',
        learnContent: {
          title: 'Dividing the Octave',
          paragraphs: [
            'In modern Western music, each octave is divided into 12 equal steps called semitones. This tuning system is called equal temperament — every semitone has exactly the same frequency ratio.',
            'To go up one semitone, multiply the frequency by the 12th root of 2 (approximately 1.0595). After 12 of these steps, the frequency has exactly doubled — one octave. For example, from A4 (440 Hz), one semitone up to A#4 is about 466 Hz.',
            'Before equal temperament, instruments were tuned using pure frequency ratios (just intonation), which sounded perfect in one key but out of tune in others. Equal temperament is a compromise — every key sounds equally good, even if no interval is mathematically pure.',
            'Simple frequency ratios produce the most consonant sounds. A perfect 5th has a ratio close to 3:2, a perfect 4th close to 4:3, and an octave is exactly 2:1. These simple ratios explain why certain intervals sound naturally pleasing.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'G4', label: 'G (3:2 ratio)' },
            { note: 'F4', label: 'F (4:3 ratio)' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C' }, { note: 'C#4', label: 'C#' },
              { note: 'D4', label: 'D' }, { note: 'D#4', label: 'D#' },
              { note: 'E4', label: 'E' }, { note: 'F4', label: 'F' },
              { note: 'F#4', label: 'F#' }, { note: 'G4', label: 'G' },
              { note: 'G#4', label: 'G#' }, { note: 'A4', label: 'A' },
              { note: 'A#4', label: 'A#' }, { note: 'B4', label: 'B' },
            ],
            [
              { note: 'A4', label: 'A4 (440 Hz)' },
              { note: 'A#4', label: 'A#4 (466 Hz)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G4', label: 'G (P5)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'F4', label: 'F (4:3 ratio)' },
              { note: 'G4', label: 'G (3:2 ratio)' },
              { note: 'C5', label: 'C (2:1 ratio)' },
            ],
          ],
        },
      },
      {
        id: 'lesson-16-3',
        title: 'Overtones & Timbre',
        description: 'Why different instruments sound different',
        type: 'intervals',
        intervals: [0, 12],
        quizType: 'note-identify',
        learnContent: {
          title: 'The Harmonic Series',
          paragraphs: [
            'When a string vibrates, it doesn\'t just vibrate as a whole — it also vibrates in halves, thirds, quarters, and so on. These extra vibrations are called overtones or harmonics, and they ring out simultaneously above the main note.',
            'The overtone series follows a natural pattern: the first overtone is an octave above (2x frequency), the next is a perfect 5th above that (3x), then another octave (4x), then a major 3rd (5x). These are the same intervals you\'ll learn throughout this course.',
            'Timbre is what makes a piano sound different from a guitar or a flute playing the same note. Each instrument emphasizes different overtones. A flute is nearly pure (few overtones), while a piano is rich and complex.',
            'This is why a perfect 5th sounds so consonant — the frequencies of the two notes align with each other\'s overtones. The physics of vibration is built into the music we hear.',
          ],
          highlights: [
            { note: 'C4', label: 'C4 (fundamental)' },
            { note: 'C5', label: 'C5 (2nd harmonic)' },
            { note: 'G4', label: 'G4 (3rd harmonic)' },
          ],
          stepHighlights: [
            [{ note: 'C4', label: 'C4 (fundamental)' }],
            [
              { note: 'C4', label: 'C4 (fundamental)' },
              { note: 'G4', label: 'G4 (3rd harmonic)' },
              { note: 'C5', label: 'C5 (2nd harmonic)' },
            ],
            [{ note: 'C4', label: 'C4' }],
            [
              { note: 'C4', label: 'C4 (root)' },
              { note: 'G4', label: 'G4 (P5)' },
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'mod-2',
    tier: 'Foundations',
    title: 'Perfect Intervals',
    description: 'Perfect 4th and Perfect 5th',
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'The Perfect 5th',
        description: '7 semitones — the most consonant interval',
        type: 'intervals',
        intervals: [7],
        learnContent: {
          title: 'Perfect 5th (P5)',
          paragraphs: [
            'The perfect 5th is 7 semitones apart. It\'s one of the most consonant and stable-sounding intervals.',
            'Think of the opening of "Twinkle Twinkle Little Star" or the Star Wars theme — that leap is a perfect 5th.',
            'From C, a perfect 5th up is G. From G, it\'s D. From D, it\'s A.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
      {
        id: 'lesson-2-2',
        title: 'The Perfect 4th',
        description: '5 semitones — the complement of the 5th',
        type: 'intervals',
        intervals: [5, 7],
        learnContent: {
          title: 'Perfect 4th (P4)',
          paragraphs: [
            'The perfect 4th is 5 semitones apart. It\'s the complement of the perfect 5th — if you invert a P5, you get a P4.',
            'Think of the opening of "Here Comes the Bride" — that\'s a perfect 4th.',
            'From C, a perfect 4th up is F. Notice: C to G is a 5th, but G to C (going up) is a 4th.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'F4', label: 'F (P4)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-3',
    tier: 'Foundations',
    title: 'Seconds & Thirds',
    description: 'Major and minor 2nds and 3rds',
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'Major & Minor 2nd',
        description: 'Half steps and whole steps',
        type: 'intervals',
        intervals: [1, 2],
        learnContent: {
          title: 'Seconds',
          paragraphs: [
            'A minor 2nd (m2) is 1 semitone — the smallest interval on a piano. It sounds tense and dissonant, like the "Jaws" theme.',
            'A major 2nd (M2) is 2 semitones — a whole step. It sounds like the beginning of a scale.',
            'From C: C to C# is a minor 2nd. C to D is a major 2nd.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'C#4', label: 'C# (m2)' },
            { note: 'D4', label: 'D (M2)' },
          ],
        },
      },
      {
        id: 'lesson-3-2',
        title: 'Major & Minor 3rd',
        description: 'The building blocks of chords',
        type: 'intervals',
        intervals: [3, 4],
        learnContent: {
          title: 'Thirds',
          paragraphs: [
            'Thirds are the building blocks of chords. A minor 3rd (m3) is 3 semitones — it sounds sad or dark.',
            'A major 3rd (M3) is 4 semitones — it sounds happy or bright.',
            'From C: C to D# (Eb) is a minor 3rd. C to E is a major 3rd. These define whether a chord is minor or major!',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'D#4', label: 'D#/Eb (m3)' },
            { note: 'E4', label: 'E (M3)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-4',
    tier: 'Building Blocks',
    title: 'Sixths & Sevenths',
    description: 'Major and minor 6ths and 7ths',
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'Major & Minor 6th',
        description: 'Wide, expressive intervals',
        type: 'intervals',
        intervals: [8, 9],
        learnContent: {
          title: 'Sixths',
          paragraphs: [
            'A minor 6th (m6) is 8 semitones. It has a bittersweet quality.',
            'A major 6th (M6) is 9 semitones. Think of "My Bonnie Lies Over the Ocean" — the opening leap is a major 6th.',
            'Sixths are inversions of thirds: flip a minor 3rd and you get a major 6th, and vice versa.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'G#4', label: 'G#/Ab (m6)' },
            { note: 'A4', label: 'A (M6)' },
          ],
        },
      },
      {
        id: 'lesson-4-2',
        title: 'Major & Minor 7th',
        description: 'Leading tones and jazz colors',
        type: 'intervals',
        intervals: [10, 11],
        learnContent: {
          title: 'Sevenths',
          paragraphs: [
            'A minor 7th (m7) is 10 semitones. It\'s the basis of dominant and minor 7th chords — essential in jazz and blues.',
            'A major 7th (M7) is 11 semitones — just one semitone short of an octave. It has a dreamy, sophisticated sound.',
            'The major 7th is the "leading tone" — it creates strong pull toward the octave.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'A#4', label: 'A#/Bb (m7)' },
            { note: 'B4', label: 'B (M7)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-5',
    tier: 'Building Blocks',
    title: 'The Tritone & Review',
    description: 'The devil\'s interval and putting it all together',
    lessons: [
      {
        id: 'lesson-5-1',
        title: 'The Tritone',
        description: '6 semitones — the most dissonant interval',
        type: 'intervals',
        intervals: [6],
        learnContent: {
          title: 'Tritone (TT)',
          paragraphs: [
            'The tritone is exactly 6 semitones — half an octave. It divides the octave perfectly in two.',
            'It was historically called "diabolus in musica" (the devil in music) because of its extreme dissonance.',
            'Think of "The Simpsons" theme or the opening of "Purple Haze" by Jimi Hendrix.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'F#4', label: 'F#/Gb (TT)' },
          ],
        },
      },
      {
        id: 'lesson-5-2',
        title: 'Interval Review',
        description: 'Practice all intervals together',
        type: 'intervals',
        intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        learnContent: {
          title: 'All Intervals',
          paragraphs: [
            'You\'ve now learned all 13 intervals from unison to octave. Let\'s review them all together.',
            'Remember: minor intervals sound darker/sadder, major intervals sound brighter/happier, and perfect intervals sound stable/open.',
            'In the practice and quiz sections, you\'ll be tested on all intervals. Use the piano to hear and compare them.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'E4', label: 'E (M3)' },
            { note: 'G4', label: 'G (P5)' },
            { note: 'C5', label: 'C (P8)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-6',
    tier: 'Building Blocks',
    title: 'Major & Minor Triads',
    description: 'Building your first chords',
    lessons: [
      {
        id: 'lesson-6-1',
        title: 'Major Triads',
        description: 'Root + Major 3rd + Perfect 5th',
        type: 'chords',
        chordTypes: ['major'],
        learnContent: {
          title: 'Major Triads',
          paragraphs: [
            'A major triad is built from three notes: the root, a major 3rd above (4 semitones), and a perfect 5th above (7 semitones).',
            'C major = C + E + G. It\'s the "happy" chord — bright, stable, resolved.',
            'Every major triad follows the same pattern: root + 4 semitones + 3 semitones.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'E4', label: 'E (M3)' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
      {
        id: 'lesson-6-2',
        title: 'Minor Triads',
        description: 'Root + Minor 3rd + Perfect 5th',
        type: 'chords',
        chordTypes: ['major', 'minor'],
        learnContent: {
          title: 'Minor Triads',
          paragraphs: [
            'A minor triad swaps the major 3rd for a minor 3rd: root + 3 semitones + 4 semitones.',
            'C minor = C + D#/Eb + G. It sounds sadder, darker, more emotional than major.',
            'The only difference between major and minor is that one note — the 3rd — moves down by one semitone.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'D#4', label: 'D#/Eb (m3)' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-7',
    tier: 'Intermediate',
    title: 'More Triads & 7th Chords',
    description: 'Diminished, augmented, and 7th chords',
    lessons: [
      {
        id: 'lesson-7-1',
        title: 'Diminished & Augmented',
        description: 'Tense and unstable triads',
        type: 'chords',
        chordTypes: ['major', 'minor', 'diminished', 'augmented'],
        learnContent: {
          title: 'Diminished & Augmented Triads',
          paragraphs: [
            'A diminished triad = root + minor 3rd + diminished 5th (tritone). C dim = C + D#/Eb + F#/Gb. It sounds tense and wants to resolve.',
            'An augmented triad = root + major 3rd + augmented 5th. C aug = C + E + G#. It sounds dreamy and unresolved.',
            'Both are less common than major/minor but add important color and tension to music.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'D#4', label: 'D#/Eb (m3)' },
            { note: 'F#4', label: 'F#/Gb (dim5)' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'D#4', label: 'D#/Eb (m3)' },
              { note: 'F#4', label: 'F#/Gb (dim5)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G#4', label: 'G# (aug5)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'D#4', label: 'D#/Eb (m3)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'F#4', label: 'F#/Gb (dim5)' },
              { note: 'G#4', label: 'G# (aug5)' },
            ],
          ],
        },
      },
      {
        id: 'lesson-7-2',
        title: '7th Chords',
        description: 'Adding a 7th for richness',
        type: 'chords',
        chordTypes: ['major7', 'minor7', 'dominant7'],
        learnContent: {
          title: '7th Chords',
          paragraphs: [
            'Add a 7th on top of a triad and you get a 7th chord — four notes instead of three.',
            'Major 7th (Cmaj7) = C + E + G + B — smooth and jazzy. Minor 7th (Cm7) = C + Eb + G + Bb — warm and mellow.',
            'Dominant 7th (C7) = C + E + G + Bb — the blues chord! It creates tension that wants to resolve.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'E4', label: 'E (M3)' },
            { note: 'G4', label: 'G (P5)' },
            { note: 'B4', label: 'B (M7)' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G4', label: 'G (P5)' },
              { note: 'B4', label: 'B (M7)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G4', label: 'G (P5)' },
              { note: 'B4', label: 'B (M7)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G4', label: 'G (P5)' },
              { note: 'A#4', label: 'Bb (m7)' },
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'mod-8',
    tier: 'Intermediate',
    title: 'Chord Inversions',
    description: 'Same chord, different voicing',
    lessons: [
      {
        id: 'lesson-8-1',
        title: 'Major Inversions',
        description: 'Root position, 1st and 2nd inversion',
        type: 'chords',
        chordTypes: ['major', 'major_1st_inv', 'major_2nd_inv'],
        learnContent: {
          title: 'Major Chord Inversions',
          paragraphs: [
            'An inversion is the same chord with a different note on the bottom. C major has three positions: root (C-E-G), 1st inversion (E-G-C), and 2nd inversion (G-C-E).',
            'In root position, the root is the lowest note. In 1st inversion, the 3rd is on the bottom. In 2nd inversion, the 5th is on the bottom.',
            'Inversions let you move smoothly between chords without big jumps. They\'re essential for practical piano playing.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'E4', label: 'E (3rd)' },
            { note: 'G4', label: 'G (5th)' },
          ],
        },
      },
      {
        id: 'lesson-8-2',
        title: 'Minor Inversions',
        description: 'Inverting minor triads',
        type: 'chords',
        chordTypes: ['minor', 'minor_1st_inv', 'minor_2nd_inv'],
        learnContent: {
          title: 'Minor Chord Inversions',
          paragraphs: [
            'Minor chords invert the same way. C minor: root (C-Eb-G), 1st inversion (Eb-G-C), 2nd inversion (G-C-Eb).',
            'Notice how the intervals between notes change with each inversion, even though the same three notes are used.',
            'Try playing all three inversions of C minor on your piano. Listen to how the color shifts slightly with each voicing.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'D#4', label: 'Eb (m3)' },
            { note: 'G4', label: 'G (5th)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-9',
    tier: 'Intermediate',
    title: 'Suspended & Power Chords',
    description: 'Sus2, sus4, and power chords',
    lessons: [
      {
        id: 'lesson-9-1',
        title: 'Suspended Chords',
        description: 'Neither major nor minor',
        type: 'chords',
        chordTypes: ['sus2', 'sus4'],
        learnContent: {
          title: 'Suspended Chords',
          paragraphs: [
            'Suspended chords replace the 3rd with either a 2nd (sus2) or 4th (sus4). Without the 3rd, they\'re neither major nor minor — they sound open and unresolved.',
            'Csus2 = C + D + G. Csus4 = C + F + G. They\'re called "suspended" because they create tension that wants to resolve back to a major or minor chord.',
            'Sus chords are everywhere in pop and rock. Think of the intro to "Pinball Wizard" by The Who — that\'s sus4 chords resolving.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'F4', label: 'F (sus4)' },
            { note: 'G4', label: 'G (5th)' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'D4', label: 'D (sus2)' },
              { note: 'F4', label: 'F (sus4)' },
              { note: 'G4', label: 'G (5th)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'D4', label: 'D (sus2)' },
              { note: 'F4', label: 'F (sus4)' },
              { note: 'G4', label: 'G (5th)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'F4', label: 'F (sus4)' },
              { note: 'G4', label: 'G (5th)' },
            ],
          ],
        },
      },
      {
        id: 'lesson-9-2',
        title: 'Power Chords',
        description: 'Root + 5th — raw and strong',
        type: 'chords',
        chordTypes: ['power', 'major', 'minor'],
        learnContent: {
          title: 'Power Chords',
          paragraphs: [
            'A power chord is just two notes: the root and the perfect 5th. No 3rd means it\'s neither major nor minor — just pure power.',
            'C5 (C power chord) = C + G. They\'re the backbone of rock and metal guitar, but they work on piano too.',
            'Power chords are great for understanding how the 3rd defines a chord\'s character. Compare C power (C-G) with C major (C-E-G) and C minor (C-Eb-G).',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'G4', label: 'G (P5)' },
          ],
          stepHighlights: [
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'G4', label: 'G (P5)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'G4', label: 'G (P5)' },
            ],
            [
              { note: 'C4', label: 'C (root)' },
              { note: 'D#4', label: 'Eb (m3)' },
              { note: 'E4', label: 'E (M3)' },
              { note: 'G4', label: 'G (P5)' },
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'mod-10',
    tier: 'Intermediate',
    title: 'Common Progressions',
    description: 'Chord sequences that power real music',
    lessons: [
      {
        id: 'lesson-10-1',
        title: 'I-IV-V-I',
        description: 'The foundation of Western music',
        type: 'chords',
        chordTypes: ['major'],
        learnContent: {
          title: 'The I-IV-V-I Progression',
          paragraphs: [
            'Roman numerals describe chords by their position in a scale. In C major: I = C major, IV = F major, V = G major. The I-IV-V-I progression is the most fundamental in Western music.',
            'Play C major, then F major, then G major, then C major again. Hear how it feels like a complete journey — tension building and resolving.',
            'This progression appears in thousands of songs from classical to rock. "Twist and Shout," "La Bamba," and countless blues songs use variations of I-IV-V.',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G' },
          ],
        },
      },
      {
        id: 'lesson-10-2',
        title: 'I-V-vi-IV',
        description: 'The pop progression',
        type: 'chords',
        chordTypes: ['major', 'minor'],
        learnContent: {
          title: 'The I-V-vi-IV Progression',
          paragraphs: [
            'This is arguably the most popular chord progression in modern music. In C major: C major - G major - A minor - F major.',
            'The lowercase "vi" means it\'s a minor chord. The shift to minor on the 3rd chord gives it an emotional, bittersweet quality.',
            'You\'ll recognize it in "Let It Be" (Beatles), "No Woman No Cry" (Bob Marley), "Someone Like You" (Adele), and hundreds more.',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G (V)' },
          ],
        },
      },
      {
        id: 'lesson-10-3',
        title: 'ii-V-I',
        description: 'The jazz progression',
        type: 'chords',
        chordTypes: ['major', 'minor', 'minor7', 'dominant7', 'major7'],
        learnContent: {
          title: 'The ii-V-I Progression',
          paragraphs: [
            'The ii-V-I is the backbone of jazz harmony. In C major: Dm7 - G7 - Cmaj7. Each chord resolves strongly into the next.',
            'The ii (D minor 7th) creates gentle tension. The V (G dominant 7th) creates strong tension. The I (C major 7th) resolves everything.',
            'This progression is in virtually every jazz standard. Once you hear it, you\'ll recognize it everywhere.',
          ],
          highlights: [
            { note: 'D4', label: 'D (ii)' },
            { note: 'F4', label: 'F' },
            { note: 'A4', label: 'A' },
            { note: 'C5', label: 'C' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-13',
    tier: 'Intermediate',
    title: 'The Circle of Fifths',
    description: 'How all 12 keys connect through perfect 5ths',
    lessons: [
      {
        id: 'lesson-13-1',
        title: 'Understanding the Circle',
        description: 'How keys connect through perfect 5ths',
        type: 'intervals',
        intervals: [7],
        learnContent: {
          title: 'The Circle of Fifths',
          visual: 'circle-of-fifths',
          visualHighlight: ['C', 'G', 'D', 'A'],
          paragraphs: [
            'The Circle of Fifths is a map of all 12 major keys arranged by their relationship. Moving clockwise, each key is a perfect 5th (7 semitones) above the previous one: C → G → D → A → E → B → F#/Gb → Db → Ab → Eb → Bb → F → back to C.',
            'Why does this matter? Keys that are next to each other on the circle share most of the same notes. C major and G major differ by only one note (F becomes F#). This makes moving between neighboring keys sound smooth and natural.',
            'Going clockwise adds one sharp each step: C (0 sharps) → G (1 sharp: F#) → D (2 sharps: F#, C#) → A (3 sharps) and so on. Going counterclockwise adds one flat each step: C → F (1 flat: Bb) → Bb (2 flats) → Eb (3 flats).',
          ],
          highlights: [
            { note: 'C4', label: 'C' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
      {
        id: 'lesson-13-2',
        title: 'Fifths & Fourths',
        description: 'Clockwise = 5th up, counterclockwise = 4th up',
        type: 'intervals',
        intervals: [5, 7],
        learnContent: {
          title: 'Fifths Going Up, Fourths Coming Down',
          visual: 'circle-of-fifths',
          visualHighlight: ['C', 'G', 'F'],
          paragraphs: [
            'Moving clockwise on the circle is a perfect 5th up (or a perfect 4th down — they\'re the same destination). C up a 5th = G. G down a 4th = C. The 4th and 5th are inversions of each other.',
            'This is why the V chord (built on the 5th) resolves so strongly to the I chord. G major → C major feels like "coming home" because G is right next to C on the circle.',
            'Try this on your piano: play C, then go up by 5ths — C, G, D, A, E, B, F#. After 12 steps you\'re back to C. Every note appears exactly once!',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'F4', label: 'F (P4)' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
      {
        id: 'lesson-13-3',
        title: 'Relative Keys & Chord Families',
        description: 'Every major key has a relative minor',
        type: 'intervals',
        intervals: [3, 4, 5, 7],
        learnContent: {
          title: 'Relative Keys on the Circle',
          visual: 'circle-of-fifths',
          visualHighlight: ['C', 'F', 'G'],
          paragraphs: [
            'Every major key has a relative minor that shares all the same notes. The relative minor is always a minor 3rd (3 semitones) below the major key. C major\'s relative minor is A minor — same notes, different "home base."',
            'On the circle, the relative minor sits on the inner ring directly next to its major key. Knowing this helps you instantly find related chords: the I, IV, and V chords of any key are right next to each other on the circle.',
            'For example, in C major: F (IV) is one step counterclockwise, G (V) is one step clockwise, and Am (vi) is the relative minor. These four chords — C, F, G, Am — make up most pop songs!',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'E4', label: 'E (M3)' },
            { note: 'F4', label: 'F (IV)' },
            { note: 'G4', label: 'G (V)' },
            { note: 'A4', label: 'A (vi)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-14',
    tier: 'Intermediate',
    title: 'Relative & Parallel Keys',
    description: 'How major and minor keys relate to each other',
    lessons: [
      {
        id: 'lesson-14-1',
        title: 'Relative Keys',
        description: 'Same notes, different home base',
        type: 'intervals',
        intervals: [3, 9],
        learnContent: {
          title: 'Relative Major & Minor',
          visual: 'circle-of-fifths',
          visualHighlight: ['C'],
          paragraphs: [
            'Every major key has a relative minor that shares exactly the same notes. C major and A minor both use only white keys — no sharps or flats. The difference is which note feels like "home."',
            'To find the relative minor, go down a minor 3rd (3 semitones) from the major key. C major → A minor. G major → E minor. F major → D minor. On the Circle of Fifths, the relative minor sits right next to its major key.',
            'To find the relative major, go up a minor 3rd from the minor key. A minor → C major. Try playing A-B-C-D-E-F-G-A, then C-D-E-F-G-A-B-C. Same notes, completely different mood!',
          ],
          highlights: [
            { note: 'A3', label: 'A (minor)' },
            { note: 'C4', label: 'C (major)' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G' },
          ],
        },
      },
      {
        id: 'lesson-14-2',
        title: 'Parallel Keys',
        description: 'Same root, different mode',
        type: 'intervals',
        intervals: [3, 4],
        learnContent: {
          title: 'Parallel Major & Minor',
          paragraphs: [
            'Parallel keys share the same root note but use different scales. C major and C minor both start on C, but C minor has three flats (Eb, Ab, Bb) that C major doesn\'t.',
            'Switching between parallel keys is a powerful musical effect. Songs that shift from major to minor (or vice versa) on the same root create a dramatic mood change. Think of the verse vs. chorus in many pop songs.',
            'Compare: C major (C-E-G) vs C minor (C-Eb-G). Only the 3rd changes — E becomes Eb. That single semitone shift transforms the entire character from bright to dark.',
          ],
          highlights: [
            { note: 'C4', label: 'C (root)' },
            { note: 'D#4', label: 'Eb (m3)' },
            { note: 'E4', label: 'E (M3)' },
            { note: 'G4', label: 'G (P5)' },
          ],
        },
      },
      {
        id: 'lesson-14-3',
        title: 'Borrowing Between Keys',
        description: 'Using chords from the parallel key',
        type: 'chords',
        chordTypes: ['major', 'minor'],
        learnContent: {
          title: 'Modal Interchange',
          paragraphs: [
            'Modal interchange (or "borrowed chords") means taking a chord from the parallel key. In C major, you can borrow chords from C minor to add color. The most common borrowed chord is the bIV — Ab major in the key of C.',
            'Another favorite: the minor iv chord. In C major, using Fm instead of F major creates a bittersweet, cinematic sound. Listen to "Creep" by Radiohead — that emotional shift is a borrowed chord.',
            'You don\'t need to memorize rules — just remember that any chord from the parallel minor can be dropped into a major key for an instant mood shift.',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'F4', label: 'F' },
            { note: 'G#4', label: 'Ab (bVI)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-15',
    tier: 'Intermediate',
    title: 'Minor Key Progressions',
    description: 'Chord sequences in minor keys',
    lessons: [
      {
        id: 'lesson-15-1',
        title: 'i-iv-v in Minor',
        description: 'The minor equivalent of I-IV-V',
        type: 'chords',
        chordTypes: ['minor'],
        learnContent: {
          title: 'The i-iv-v Progression',
          paragraphs: [
            'In a minor key, the basic I-IV-V becomes i-iv-v — all minor chords. In A minor: Am - Dm - Em. This creates a darker, more brooding version of the classic progression.',
            'However, many songs use a major V chord even in minor keys — the "harmonic minor" approach. Am - Dm - E major. The major V (E) contains G# which creates a strong pull back to Am.',
            'Try both on your piano: Am → Dm → Em → Am (all minor, softer resolution) vs Am → Dm → E → Am (major V, stronger resolution). The major V version is more common in classical and pop.',
          ],
          highlights: [
            { note: 'A3', label: 'A (i)' },
            { note: 'C4', label: 'C' },
            { note: 'E4', label: 'E (v/V)' },
          ],
        },
      },
      {
        id: 'lesson-15-2',
        title: 'i-VI-III-VII',
        description: 'The epic minor progression',
        type: 'chords',
        chordTypes: ['major', 'minor'],
        learnContent: {
          title: 'The Andalusian & Epic Minor Progressions',
          paragraphs: [
            'The i-VII-VI-V (or "Andalusian cadence") is one of the most recognizable minor progressions. In A minor: Am - G - F - E. It descends step by step and sounds dramatic and inevitable.',
            'You\'ve heard it in "Stairway to Heaven" (intro), "Hit the Road Jack," flamenco music, and countless film scores. The descending bass line (A-G-F-E) gives it a feeling of falling or building tension.',
            'A variation — i-VI-III-VII — uses Am - F - C - G. This is the minor version of the "pop progression" and appears in "Zombie" by The Cranberries, "Save Tonight," and many rock ballads.',
          ],
          highlights: [
            { note: 'A3', label: 'A (i)' },
            { note: 'C4', label: 'C (III)' },
            { note: 'F4', label: 'F (VI)' },
            { note: 'G4', label: 'G (VII)' },
          ],
        },
      },
      {
        id: 'lesson-15-3',
        title: 'Minor ii-V-i',
        description: 'Jazz in minor keys',
        type: 'chords',
        chordTypes: ['minor', 'minor7', 'dominant7', 'diminished'],
        learnContent: {
          title: 'The Minor ii-V-i',
          paragraphs: [
            'The jazz ii-V-I has a minor key equivalent: iiø-V7-i. In A minor: Bm7b5 (B half-diminished) - E7 - Am. The half-diminished ii chord gives it a distinctly darker, jazzier flavor.',
            'The V chord (E7) stays dominant even in minor — that major 3rd (G#) in E7 creates the leading tone that pulls strongly back to Am. This is why the harmonic minor scale exists: to provide that G#.',
            'This progression is the backbone of minor jazz standards like "Autumn Leaves," "Blue Bossa," and "Fly Me to the Moon" (which moves between relative major and minor).',
          ],
          highlights: [
            { note: 'B3', label: 'B (iiø)' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E (V7)' },
            { note: 'A4', label: 'A (i)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-11',
    tier: 'Advanced',
    title: 'Major & Minor Scales',
    description: 'The foundation of melody and harmony',
    lessons: [
      {
        id: 'lesson-11-1',
        title: 'The Major Scale',
        description: 'Whole-whole-half-whole-whole-whole-half',
        type: 'intervals',
        intervals: [0, 2, 4, 5, 7, 9, 11, 12],
        learnContent: {
          title: 'The Major Scale',
          paragraphs: [
            'The major scale is the most important scale in Western music. It follows the pattern: whole step, whole step, half step, whole step, whole step, whole step, half step.',
            'C major scale: C-D-E-F-G-A-B-C. It uses only white keys — no sharps or flats. Every other major scale follows the same interval pattern from a different starting note.',
            'The major scale sounds happy, bright, and resolved. It\'s the basis for major chords, major keys, and most of the music you hear daily.',
          ],
          highlights: [
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'G4', label: 'G' },
            { note: 'A4', label: 'A' },
            { note: 'B4', label: 'B' },
          ],
        },
      },
      {
        id: 'lesson-11-2',
        title: 'The Natural Minor Scale',
        description: 'The darker sibling of major',
        type: 'intervals',
        intervals: [0, 2, 3, 5, 7, 8, 10, 12],
        learnContent: {
          title: 'The Natural Minor Scale',
          paragraphs: [
            'The natural minor scale follows: whole, half, whole, whole, half, whole, whole. Compared to major, the 3rd, 6th, and 7th degrees are lowered by a half step.',
            'A natural minor: A-B-C-D-E-F-G-A. Like C major, it uses only white keys! A minor is the "relative minor" of C major — same notes, different starting point.',
            'The minor scale sounds darker, sadder, and more emotional. It\'s the basis for minor keys and minor chords.',
          ],
          highlights: [
            { note: 'A3', label: 'A' },
            { note: 'B3', label: 'B' },
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'G4', label: 'G' },
          ],
        },
      },
      {
        id: 'lesson-11-3',
        title: 'Pentatonic Scales',
        description: 'Five notes, endless possibilities',
        type: 'intervals',
        intervals: [0, 2, 4, 7, 9, 12],
        learnContent: {
          title: 'Pentatonic Scales',
          paragraphs: [
            'Pentatonic scales use only 5 notes instead of 7. The major pentatonic removes the 4th and 7th: C-D-E-G-A. No half steps means it\'s almost impossible to play a "wrong" note.',
            'The minor pentatonic removes the 2nd and 6th: A-C-D-E-G. This is the most-used scale in blues, rock, and pop improvisation.',
            'Try playing only the black keys on your piano — that\'s a pentatonic scale (Gb major pentatonic). It always sounds good!',
          ],
          highlights: [
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G' },
            { note: 'A4', label: 'A' },
          ],
        },
      },
      {
        id: 'lesson-11-4',
        title: 'Harmonic Minor Scale',
        description: 'Minor with a raised 7th',
        type: 'intervals',
        intervals: [0, 2, 3, 5, 7, 8, 11, 12],
        learnContent: {
          title: 'The Harmonic Minor Scale',
          paragraphs: [
            'The harmonic minor scale is the natural minor with one change: the 7th degree is raised by a half step. In A: A-B-C-D-E-F-G#-A. This creates a leading tone that pulls strongly toward the root.',
            'That raised 7th creates an unusual gap of 3 semitones between the 6th and 7th degrees (F to G#). This interval — an augmented 2nd — gives harmonic minor its distinctive, exotic sound.',
            'Classical composers use this scale constantly because it allows dominant chords (V and V7) in minor keys. The chord built on the 5th degree becomes major (E-G#-B in A minor) instead of minor, giving stronger resolutions.',
          ],
          highlights: [
            { note: 'A3', label: 'A' },
            { note: 'B3', label: 'B' },
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'G#4', label: 'G#' },
          ],
        },
      },
      {
        id: 'lesson-11-5',
        title: 'Melodic Minor Scale',
        description: 'Smooth voice leading in minor',
        type: 'intervals',
        intervals: [0, 2, 3, 5, 7, 9, 11, 12],
        learnContent: {
          title: 'The Melodic Minor Scale',
          paragraphs: [
            'The melodic minor scale solves the awkward augmented 2nd gap in harmonic minor by also raising the 6th degree. Going up in A: A-B-C-D-E-F#-G#-A. This creates smooth stepwise motion.',
            'In classical theory, melodic minor descends differently — using the natural minor form going down: A-G-F-E-D-C-B-A. In jazz, the ascending form is used in both directions.',
            'The melodic minor is important in jazz because many modes are derived from it: Dorian b2, Lydian Dominant, Altered scale, and more. It bridges the gap between major and minor tonality.',
          ],
          highlights: [
            { note: 'A3', label: 'A' },
            { note: 'B3', label: 'B' },
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F#4', label: 'F#' },
            { note: 'G#4', label: 'G#' },
          ],
        },
      },
      {
        id: 'lesson-11-6',
        title: 'The Blues Scale',
        description: 'Six notes that define a genre',
        type: 'intervals',
        intervals: [0, 3, 5, 6, 7, 10, 12],
        learnContent: {
          title: 'The Blues Scale',
          paragraphs: [
            'The blues scale is the minor pentatonic with one added note: the "blue note" (b5/tritone). In C: C-Eb-F-F#-G-Bb-C. That added chromatic note between the 4th and 5th creates the tension that defines the blues sound.',
            'The blue note (F# in C blues) doesn\'t resolve neatly — it sits right between the 4th and 5th, creating an intentional clash. Blues musicians bend, slide, and linger on this note for expressive effect.',
            'The blues scale works over both major and minor chord progressions. It\'s the foundation of blues, rock, and jazz improvisation. Try playing it slowly over a C7 chord and you\'ll immediately hear the blues.',
          ],
          highlights: [
            { note: 'C4', label: 'C' },
            { note: 'D#4', label: 'Eb' },
            { note: 'F4', label: 'F' },
            { note: 'F#4', label: 'F#' },
            { note: 'G4', label: 'G' },
            { note: 'A#4', label: 'Bb' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-17',
    tier: 'Advanced',
    title: 'Diatonic Chords',
    description: 'Building chords from scale degrees',
    lessons: [
      {
        id: 'lesson-17-1',
        title: 'Chords from the Major Scale',
        description: 'Why some chords are major and others minor',
        type: 'chords',
        chordTypes: ['major', 'minor', 'diminished'],
        learnContent: {
          title: 'Building Chords from Scales',
          paragraphs: [
            'Every major scale produces 7 chords — one built on each degree — using only the notes of that scale. Stack every other note (1-3-5) from each degree and you get the diatonic chords.',
            'In C major: C-E-G (major), D-F-A (minor), E-G-B (minor), F-A-C (major), G-B-D (major), A-C-E (minor), B-D-F (diminished). The pattern is always: I-ii-iii-IV-V-vi-vii°.',
            'Roman numerals show chord quality: uppercase = major, lowercase = minor, ° = diminished. This pattern holds for every major key — memorize it once and you know the chords in all 12 keys.',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G' },
            { note: 'D4', label: 'D (ii)' },
            { note: 'F4', label: 'F' },
            { note: 'A4', label: 'A' },
          ],
        },
      },
      {
        id: 'lesson-17-2',
        title: 'Diatonic Chord Progressions',
        description: 'Common patterns: I-IV-V, I-V-vi-IV',
        type: 'chords',
        chordTypes: ['major', 'minor'],
        learnContent: {
          title: 'Common Chord Progressions',
          paragraphs: [
            'Most popular music uses just a few chord progressions from the diatonic system. The I-IV-V (C-F-G in C major) is the foundation of blues, rock, and folk. The I-V-vi-IV (C-G-Am-F) is the "pop progression" — used in hundreds of hit songs.',
            'The vi-IV-I-V (Am-F-C-G) is the same four chords starting from a different point, giving a more emotional feel. The ii-V-I (Dm-G-C) is the most important progression in jazz.',
            'Understanding diatonic chords lets you transpose songs to any key instantly. If you know a song is I-V-vi-IV, you can play it in G as G-D-Em-C, or in D as D-A-Bm-G.',
          ],
          highlights: [
            { note: 'C4', label: 'C (I)' },
            { note: 'F4', label: 'F (IV)' },
            { note: 'G4', label: 'G (V)' },
            { note: 'A4', label: 'A (vi)' },
          ],
        },
      },
      {
        id: 'lesson-17-3',
        title: 'Minor Key Harmony',
        description: 'Diatonic chords in minor keys',
        type: 'chords',
        chordTypes: ['major', 'minor', 'diminished', 'augmented'],
        learnContent: {
          title: 'Chords in Minor Keys',
          paragraphs: [
            'The natural minor scale produces its own set of diatonic chords: i-ii°-III-iv-v-VI-VII. In A minor: Am-Bdim-C-Dm-Em-F-G. Notice the III, VI, and VII are major — the opposite positions from the major key.',
            'In practice, the harmonic minor\'s raised 7th gives us a major V chord (E-G#-B in A minor) and a diminished vii° (G#-B-D). This stronger V-i resolution is why harmonic minor is so common in classical music.',
            'Songs in minor keys often mix chords from natural and harmonic minor freely. A minor song might use both Em (from natural minor) and E major (from harmonic minor) depending on the desired tension.',
          ],
          highlights: [
            { note: 'A3', label: 'A (i)' },
            { note: 'C4', label: 'C (III)' },
            { note: 'D4', label: 'D (iv)' },
            { note: 'E4', label: 'E (v/V)' },
            { note: 'F4', label: 'F (VI)' },
            { note: 'G4', label: 'G (VII)' },
          ],
        },
      },
    ],
  },
  {
    id: 'mod-12',
    tier: 'Advanced',
    title: 'Modes',
    description: 'Seven flavors of the major scale',
    lessons: [
      {
        id: 'lesson-12-1',
        title: 'Dorian Mode',
        description: 'Minor with a bright 6th',
        type: 'intervals',
        intervals: [0, 2, 3, 5, 7, 9, 10, 12],
        learnContent: {
          title: 'Dorian Mode',
          paragraphs: [
            'Dorian is the 2nd mode of the major scale. Play a C major scale but start and end on D: D-E-F-G-A-B-C-D. That\'s D Dorian.',
            'It\'s like natural minor but with a raised 6th. This gives it a brighter, jazzier feel compared to plain minor.',
            'Dorian is huge in jazz, funk, and soul. Think "So What" by Miles Davis or "Oye Como Va" by Santana.',
          ],
          highlights: [
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'G4', label: 'G' },
            { note: 'A4', label: 'A' },
            { note: 'B4', label: 'B' },
            { note: 'C5', label: 'C' },
          ],
        },
      },
      {
        id: 'lesson-12-2',
        title: 'Mixolydian Mode',
        description: 'Major with a bluesy 7th',
        type: 'intervals',
        intervals: [0, 2, 4, 5, 7, 9, 10, 12],
        learnContent: {
          title: 'Mixolydian Mode',
          paragraphs: [
            'Mixolydian is the 5th mode. Play C major starting on G: G-A-B-C-D-E-F-G. It\'s like major but with a lowered 7th.',
            'That flat 7th gives it a bluesy, rock feel. It\'s the scale that matches dominant 7th chords perfectly.',
            'Think of "Sweet Home Alabama" or "Norwegian Wood" — that relaxed, slightly bluesy major sound is Mixolydian.',
          ],
          highlights: [
            { note: 'G3', label: 'G' },
            { note: 'A3', label: 'A' },
            { note: 'B3', label: 'B' },
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
          ],
        },
      },
      {
        id: 'lesson-12-3',
        title: 'Other Modes',
        description: 'Phrygian, Lydian, and Locrian',
        type: 'intervals',
        intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        learnContent: {
          title: 'Phrygian, Lydian & Locrian',
          paragraphs: [
            'Phrygian (3rd mode) has a flat 2nd — it sounds Spanish or Middle Eastern. E Phrygian: E-F-G-A-B-C-D. Think flamenco guitar.',
            'Lydian (4th mode) has a raised 4th — it sounds dreamy and floating. F Lydian: F-G-A-B-C-D-E. Think "The Simpsons" theme or film scores.',
            'Locrian (7th mode) has a flat 2nd and flat 5th — it\'s the darkest and most unstable mode. B Locrian: B-C-D-E-F-G-A. Rarely used on its own but important in jazz theory.',
          ],
          highlights: [
            { note: 'E4', label: 'E (Phrygian)' },
            { note: 'F4', label: 'F (Lydian)' },
            { note: 'B4', label: 'B (Locrian)' },
          ],
          stepHighlights: [
            [
              { note: 'E4', label: 'E' }, { note: 'F4', label: 'F' },
              { note: 'G4', label: 'G' }, { note: 'A4', label: 'A' },
              { note: 'B4', label: 'B' }, { note: 'C5', label: 'C' },
              { note: 'D5', label: 'D' },
            ],
            [
              { note: 'F4', label: 'F' }, { note: 'G4', label: 'G' },
              { note: 'A4', label: 'A' }, { note: 'B4', label: 'B' },
              { note: 'C5', label: 'C' }, { note: 'D5', label: 'D' },
              { note: 'E5', label: 'E' },
            ],
            [
              { note: 'B3', label: 'B' }, { note: 'C4', label: 'C' },
              { note: 'D4', label: 'D' }, { note: 'E4', label: 'E' },
              { note: 'F4', label: 'F' }, { note: 'G4', label: 'G' },
              { note: 'A4', label: 'A' },
            ],
          ],
        },
      },
    ],
  },
];

export function noteToMidi(noteName) {
  const match = noteName.match(/^([A-G]#?)(\d)$/);
  if (!match) return null;
  const [, note, octave] = match;
  return NOTE_NAMES.indexOf(note) + (parseInt(octave) + 1) * 12;
}

export function midiToNote(midi) {
  const octave = Math.floor(midi / 12) - 1;
  const note = NOTE_NAMES[midi % 12];
  return `${note}${octave}`;
}

export function getIntervalName(semitones) {
  return INTERVAL_NAMES[semitones] || `${semitones} semitones`;
}

export function generateIntervalQuestion(intervals, rootRange = ['C3', 'C5']) {
  const interval = intervals[Math.floor(Math.random() * intervals.length)];
  const minMidi = noteToMidi(rootRange[0]);
  const maxMidi = Math.max(minMidi, noteToMidi(rootRange[1]) - interval);
  const rootMidi = minMidi + Math.floor(Math.random() * (maxMidi - minMidi + 1));
  const root = midiToNote(rootMidi);
  const target = midiToNote(rootMidi + interval);
  return { root, target, interval, intervalName: getIntervalName(interval) };
}

export function generateChordQuestion(chordTypes, rootRange = ['C3', 'C5']) {
  const typeKey = chordTypes[Math.floor(Math.random() * chordTypes.length)];
  const chord = CHORD_TYPES[typeKey];
  const maxInterval = Math.max(...chord.intervals);
  const minMidi = noteToMidi(rootRange[0]);
  const maxMidi = Math.max(minMidi, noteToMidi(rootRange[1]) - maxInterval);
  const rootMidi = minMidi + Math.floor(Math.random() * (maxMidi - minMidi + 1));
  const root = midiToNote(rootMidi);
  const notes = chord.intervals.map(i => midiToNote(rootMidi + i));
  return { root, notes, typeKey, typeName: chord.name, intervals: chord.intervals };
}

export function generateNoteIdentifyQuestion() {
  const noteIndex = Math.floor(Math.random() * 12);
  const octave = 3 + Math.floor(Math.random() * 2); // octave 3 or 4
  const noteName = `${NOTE_NAMES[noteIndex]}${octave}`;
  return { targetNote: noteName, noteLetter: NOTE_NAMES[noteIndex] };
}

export function generateOctaveFindQuestion() {
  const whiteNotes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const noteLetter = whiteNotes[Math.floor(Math.random() * whiteNotes.length)];
  const sourceOctave = 3 + Math.floor(Math.random() * 2); // 3 or 4
  const targetOctave = sourceOctave === 3 ? 4 : 3;
  const direction = targetOctave > sourceOctave ? 'above' : 'below';
  return {
    sourceNote: `${noteLetter}${sourceOctave}`,
    targetNote: `${noteLetter}${targetOctave}`,
    noteLetter,
    direction,
  };
}

export function getLessonById(lessonId) {
  for (const mod of modules) {
    for (const lesson of mod.lessons) {
      if (lesson.id === lessonId) return { lesson, module: mod };
    }
  }
  return null;
}
