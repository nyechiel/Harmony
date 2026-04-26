# Harmony

A browser-based piano music theory trainer. Learn intervals, chords, scales, and ear training through structured lessons with interactive piano visualization and spaced repetition.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest (165 tests)
npm run build      # production build to dist/
```

## What it does

Harmony teaches music theory through a progressive curriculum organized into modules:

1. **The Basics** -- notes, unisons, octaves
2. **Intervals** -- minor/major 2nds through perfect 5ths, tritone
3. **More Intervals** -- minor/major 6ths, 7ths, octave
4. **Chords** -- major, minor, diminished, augmented, sus, power chords, inversions
5. **Advanced** -- 7th chords, Circle of Fifths

Each lesson has three phases: **Learn** (illustrated explanations with piano highlights and audio), **Practice** (identify intervals/chords/notes interactively), and **Quiz** (10-question assessment with scoring).

Additional tools beyond the curriculum:
- **Quick Drill** -- rapid-fire interval and chord identification
- **Ear Training** -- audio-only identification (melodic or harmonic playback)
- **Reference Card** -- lookup tables for intervals, chords, and scales

## Tech stack

- **React 19** -- functional components, hooks only (no classes, no router)
- **Vite 8** -- dev server and build
- **Tailwind CSS v4** -- utility-first styling via `@tailwindcss/vite` plugin
- **Tone.js** -- Web Audio synthesis using Salamander piano samples (CDN-hosted)
- **Vitest + React Testing Library** -- 165 tests across components, curriculum data, storage, and spaced repetition

No backend. All state persists in `localStorage` under the key `harmony-app-state`.

## Project structure

```
src/
  App.jsx                 # Root component, view routing via state (no router)
  main.jsx                # React DOM entry point
  index.css               # Tailwind imports
  components/
    Dashboard.jsx         # Home screen: module browser, progress, quick tools, weak items
    LessonView.jsx        # Lesson shell: phase tabs, session timer, completion summary
    LearnPhase.jsx        # Step-by-step explanations with piano highlights and TTS
    PracticePhase.jsx     # Interactive exercises with immediate feedback
    QuizPhase.jsx         # 10-question assessments (note-identify, octave-find, interval/chord)
    QuickDrill.jsx        # Untimed rapid-fire practice
    EarTraining.jsx       # Audio-only interval/chord identification
    ReferenceCard.jsx     # Theory reference tables (intervals, chords, scales)
    Piano.jsx             # Interactive 3-octave piano (C3-B5) with highlight system
    CircleOfFifths.jsx    # SVG Circle of Fifths visualization
  data/
    curriculum.js         # All lesson content, question generators, music theory constants
  utils/
    audio.js              # Tone.js wrapper: playNote, playNotes, playSequence
    storage.js            # localStorage persistence: progress, quiz results, streaks
    spacedRepetition.js   # SM-2 algorithm for tracking weak items
  test/
    setup.js              # Global mocks (audio, speechSynthesis)
    components.test.jsx   # Component tests (165 tests)
    curriculum.test.js    # Curriculum data integrity tests
    spacedRepetition.test.js
    storage.test.js
```

## Architecture notes

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed design decisions, data flow, and extension points.

## Disclaimer

There are currently no plans to make this app publicly available as a hosted service. It is primarily a project for me to practice AI-driven product development.
