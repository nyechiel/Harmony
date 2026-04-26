import { useState, useEffect, useCallback, useRef } from 'react';
import Piano from './Piano';
import CircleOfFifths from './CircleOfFifths';
import { playNote, playSequence, playNotes } from '../utils/audio';
import { markLessonPhaseComplete } from '../utils/storage';


export default function LearnPhase({ lesson, onComplete }) {
  const { learnContent } = lesson;
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isFirstRender = useRef(true);
  const paragraphs = learnContent.paragraphs;

  const stopSpeech = useCallback(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    stopSpeech();
  }, [currentStep, stopSpeech]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const notes = (learnContent.stepHighlights
      ? (learnContent.stepHighlights[currentStep] || [])
      : learnContent.highlights
    ).map(h => h.note);
    if (notes.length === 0) return;
    const timer = setTimeout(() => {
      if (notes.length > 1) {
        playSequence(notes, 0.6);
      } else {
        playNote(notes[0]);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [currentStep]);

  const activeHighlightList = learnContent.stepHighlights
    ? (learnContent.stepHighlights[currentStep] || [])
    : learnContent.highlights;

  const highlights = {};
  activeHighlightList.forEach(h => {
    highlights[h.note] = { type: 'target', label: h.label };
  });
  if (activeHighlightList.length > 0) {
    highlights[activeHighlightList[0].note] = {
      type: 'root',
      label: activeHighlightList[0].label,
    };
  }

  function handlePlayAll() {
    const notes = activeHighlightList.map(h => h.note);
    if (notes.length > 1) {
      playSequence(notes, 0.6);
    } else if (notes.length === 1) {
      playNote(notes[0]);
    }
  }

  function handlePlayChord() {
    const notes = activeHighlightList.map(h => h.note);
    if (notes.length > 1) {
      playNotes(notes);
    }
  }

  function handleSpeak() {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(paragraphs[currentStep]);
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function handleNext() {
    if (currentStep < paragraphs.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      markLessonPhaseComplete(lesson.id, 'learn');
      onComplete();
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">{learnContent.title}</h2>

      <div className="bg-slate-800 rounded-xl p-6 min-h-[120px]">
        <div className="flex items-start gap-3">
          <p className="text-lg text-slate-200 leading-relaxed flex-1">
            {paragraphs[currentStep]}
          </p>
          {window.speechSynthesis && (
            <button
              onClick={handleSpeak}
              className={`shrink-0 p-2 rounded-lg transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
              }`}
              aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
              title={isSpeaking ? 'Stop reading' : 'Read aloud'}
            >
              {isSpeaking ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="3" width="10" height="10" rx="1" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2L4 5.5H1.5v5H4L8 14V2z" fill="currentColor" /><path d="M11 5.5a3.5 3.5 0 010 5" /><path d="M13 3.5a6.5 6.5 0 010 9" /></svg>
              )}
            </button>
          )}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="text-slate-500 text-xs mr-1">Step {currentStep + 1} of {paragraphs.length}</span>
          {paragraphs.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentStep(i)}
              aria-label={`Step ${i + 1} of ${paragraphs.length}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === currentStep ? 'bg-indigo-400' : 'bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      {learnContent.visual === 'circle-of-fifths' && (
        <CircleOfFifths highlight={learnContent.visualHighlight || []} />
      )}

      <Piano highlights={highlights} />

      <div className="flex justify-center gap-3">
        <button
          onClick={handlePlayAll}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Play Sequence
        </button>
        {activeHighlightList.length > 2 && (
          <button
            onClick={handlePlayChord}
            className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
          >
            Play as Chord
          </button>
        )}
      </div>

      <div className="flex justify-between pt-4">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-default text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          {currentStep < paragraphs.length - 1 ? 'Next' : 'Start Practice →'}
        </button>
      </div>
    </div>
  );
}
