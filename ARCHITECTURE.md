# Architecture

## Routing

There is no router library. `App.jsx` manages views via React state (`currentLesson`, `quickDrill`, `earTraining`, `referenceCard`). One exception: `?view=reference` in the URL opens the Reference Card directly, allowing lesson views to link to it in a new tab.

## Lesson data model

All content lives in `src/data/curriculum.js`. The `modules` array is the single source of truth for lesson structure:

```
modules[] -> module -> lessons[] -> lesson
```

Each lesson object has:
- `id` -- unique identifier (e.g. `lesson-2-1`)
- `type` -- `"intervals"` or `"chords"`, determines practice/quiz behavior
- `intervals` or `chordTypes` -- the specific items this lesson covers
- `quizType` -- `"note-identify"`, `"octave-find"`, or default (interval/chord identification)
- `learnContent` -- step-by-step content with paragraphs, highlights, and optional stepHighlights

The file also exports question generators (`generateIntervalQuestion`, `generateChordQuestion`, etc.) and music theory constants (`NOTE_NAMES`, `INTERVAL_NAMES`, `CHORD_TYPES`, `SCALE_TYPES`).

## Lesson flow

Each lesson moves through three phases managed by `LessonView.jsx`:

1. **Learn** (`LearnPhase.jsx`) -- paginated paragraphs with piano highlights that update per step. Auto-plays highlighted notes on step navigation. Supports TTS via Web Speech API.
2. **Practice** (`PracticePhase.jsx`) -- generates questions using the lesson's intervals/chords. Tracks correct/total. Records results in spaced repetition.
3. **Quiz** (`QuizPhase.jsx`) -- 10 fixed-length questions. Routes to the correct quiz sub-component based on `lesson.quizType`. Saves results to storage. Shows celebration animation for scores >= 90%.

Phase completion auto-advances to the next phase. After the quiz, a session summary shows time spent. Lesson completion advances to the next lesson (or next module).

## Piano component

`Piano.jsx` renders a 3-octave keyboard (C3-B5, 36 keys). It accepts:
- `highlights` -- object mapping note names (e.g. `"C4"`) to `{ type, label }` for visual feedback
- `onKeyClick` -- callback for interactive modes

Highlight types: `root` (blue), `target` (green), `chord` (purple), `correct` (green), `incorrect` (red).

## Audio

`audio.js` wraps Tone.js with three functions:
- `playNote(name)` -- single note
- `playNotes(names)` -- simultaneous (harmonic)
- `playSequence(names, interval)` -- sequential (melodic)

Audio loads lazily on first user interaction via `ensureAudioReady()`, which starts the AudioContext and loads Salamander piano samples from the Tone.js CDN. The sampler uses a sparse set of samples and Tone.js interpolates the rest.

## State persistence

`storage.js` manages a single `localStorage` object (`harmony-app-state`) with:
- `completedLessons` -- `{ [lessonId]: { learn: true, practice: true, quiz: true } }`
- `quizResults` -- `{ [lessonId]: [{ score, total, percentage, timestamp }] }`
- `streak` -- `{ current, lastDate }` (daily streak, resets if a day is missed)
- `spacedRepetition` -- SM-2 item states (managed by `spacedRepetition.js`)

## Spaced repetition

`spacedRepetition.js` implements SM-2. Each reviewed item gets an ease factor adjusted by response quality (1 = wrong, 5 = perfect). Items with low ease (<2.0) or few repetitions (<2) surface as "Areas to improve" on the Dashboard. Users can dismiss items individually or clear all.

Item IDs follow the pattern `lessonId:type:value` (e.g. `lesson-2-1:7` for perfect 5th, `ear:interval:3` for ear training minor 3rd).

## Question generation

Questions are generated randomly with constraints:
- `generateIntervalQuestion(intervals)` -- picks a random root note (C3-C5), random interval from the provided list, computes the target note
- `generateChordQuestion(chordTypes)` -- picks a random root, builds the chord from the type's interval pattern
- `generateNoteIdentifyQuestion()` -- picks a random note letter and octave
- `generateOctaveFindQuestion()` -- picks a note and direction (up/down)

Helper: `noteToMidi` / `midiToNote` handle note name <-> MIDI number conversion. All note names use the format `NoteName + Octave` (e.g. `C#4`).

## Testing

Tests run with Vitest + jsdom. Audio is globally mocked in `setup.js` (all audio functions are no-ops). SpeechSynthesis is also mocked globally.

Test files:
- `components.test.jsx` -- renders components, simulates interactions, verifies UI state
- `curriculum.test.js` -- validates data integrity (all lessons have required fields, intervals are valid, etc.)
- `spacedRepetition.test.js` -- SM-2 algorithm correctness
- `storage.test.js` -- localStorage read/write/streak logic

## Design decisions

- **No router**: the app is a single-page tool with a small number of views. State-based routing avoids a dependency and keeps navigation simple.
- **No TypeScript**: the codebase is small enough that JSDoc-style conventions and test coverage provide sufficient safety.
- **CDN audio samples**: avoids bundling ~50MB of piano samples. Tradeoff: requires internet on first load.
- **localStorage only**: no accounts, no sync. All data stays on the user's machine.
- **Render purity**: random values and timestamps are computed in event handlers or `useState` initializers, never during render. This ensures compatibility with React Compiler and StrictMode.
- **Desktop-only**: UI is optimized for laptop/PC screens. No mobile-specific layouts or touch gestures.

## Extending the curriculum

To add a new lesson:
1. Add a lesson object to the appropriate module in `curriculum.js`
2. Set `type`, `intervals`/`chordTypes`, and `quizType`
3. Write `learnContent` with paragraphs and highlights (optionally `stepHighlights` for per-step piano highlights)
4. The practice and quiz phases auto-generate questions from the lesson's interval/chord list

To add a new chord type: add it to `CHORD_TYPES` in `curriculum.js` with a `name` and `intervals` array. It becomes available to any lesson that references its key.

To add a new quiz type: add a component in `QuizPhase.jsx` and route to it via the `quizType` field on the lesson object.
