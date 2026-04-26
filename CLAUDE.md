# Harmony -- AI Agent Guide

## Commands

```bash
npm run dev          # Start dev server (Vite, port 5173)
npm test             # Run all tests (vitest run)
npm run test:watch   # Watch mode
npm run build        # Production build
npm run lint         # ESLint
```

## Code conventions

- React 19 with functional components and hooks. No class components, no router.
- Tailwind CSS v4 via `@tailwindcss/vite` plugin. No CSS modules, no styled-components.
- All components in `src/components/`. No nesting, no barrel exports.
- Utilities in `src/utils/`. Curriculum data and generators in `src/data/curriculum.js`.
- Tests in `src/test/`. Audio and speechSynthesis are globally mocked in `setup.js`.
- No TypeScript. Plain JSX.

## Render purity

React Compiler compatibility is a priority. Never:
- Call `Math.random()` or `Date.now()` during render. Use `useState` initializers or event handlers.
- Mutate refs during render. Use `useEffect` to sync ref values.

## Testing patterns

- Tests use Vitest + React Testing Library + jsdom.
- Audio functions (`playNote`, `playNotes`, `playSequence`) are mocked globally -- never need per-test audio mocking.
- Query by role and accessible name first. `getByText` as fallback.
- When testing randomized questions, interact with the generated UI rather than asserting specific values.

## Key data structures

Lesson objects have a `type` (`"intervals"` or `"chords"`) that determines which practice/quiz mode runs. The `quizType` field (`"note-identify"`, `"octave-find"`, or omitted for default) selects the quiz sub-component.

Note names are strings like `"C#4"` (note letter + optional sharp + octave number). MIDI conversion helpers are in `curriculum.js`.

localStorage key: `harmony-app-state`. Contains `completedLessons`, `quizResults`, `streak`, `spacedRepetition`.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed design decisions, data flow, and extension points.

## Gotchas

- `curriculum.js` is ~1600 lines. Most of it is lesson content data, not logic. The generators and helpers are at the top; lesson data fills the rest.
- The Piano component renders 36 keys (C3-B5). Note names outside this range won't display.
- Audio loads from CDN on first interaction. Tests never hit the network.
- The app is desktop-only. Do not add mobile-specific layouts or touch gestures.
