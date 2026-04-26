import { useState, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import LessonView from './components/LessonView';
import QuickDrill from './components/QuickDrill';
import EarTraining from './components/EarTraining';
import ReferenceCard from './components/ReferenceCard';
import { modules, getLessonById } from './data/curriculum';
import { ensureAudioReady } from './utils/audio';

function getInitialView() {
  const params = new URLSearchParams(window.location.search);
  return params.get('view') || null;
}

function App() {
  const initialView = getInitialView();
  const [currentLesson, setCurrentLesson] = useState(null);
  const [quickDrill, setQuickDrill] = useState(false);
  const [earTraining, setEarTraining] = useState(false);
  const [referenceCard, setReferenceCard] = useState(initialView === 'reference');
  const [audioStarted, setAudioStarted] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const [lessonInitialPhase, setLessonInitialPhase] = useState(null);

  const initAudio = useCallback(async () => {
    if (audioStarted) return true;
    setAudioLoading(true);
    try {
      await ensureAudioReady();
      setAudioStarted(true);
      setAudioError(null);
      return true;
    } catch {
      setAudioError('Could not load audio samples. Check your internet connection and try again.');
      return false;
    } finally {
      setAudioLoading(false);
    }
  }, [audioStarted]);

  const handleSelectLesson = useCallback(async (lesson, initialPhase) => {
    if (!await initAudio()) return;
    setLessonInitialPhase(initialPhase || null);
    setCurrentLesson(lesson);
  }, [initAudio]);

  const handleStartQuickDrill = useCallback(async () => {
    if (!await initAudio()) return;
    setQuickDrill(true);
  }, [initAudio]);

  const handleQuickDrillDone = useCallback(() => {
    setQuickDrill(false);
  }, []);

  const handleStartEarTraining = useCallback(async () => {
    if (!await initAudio()) return;
    setEarTraining(true);
  }, [initAudio]);

  const handleEarTrainingDone = useCallback(() => {
    setEarTraining(false);
  }, []);

  const handleOpenReference = useCallback(() => {
    setReferenceCard(true);
  }, []);

  const handleReferenceBack = useCallback(() => {
    setReferenceCard(false);
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const handleBack = useCallback(() => {
    setCurrentLesson(null);
  }, []);

  const handleLessonComplete = useCallback(() => {
    if (!currentLesson) return;
    setLessonInitialPhase(null);
    const result = getLessonById(currentLesson.id);
    if (!result) { setCurrentLesson(null); return; }
    const { module: mod } = result;
    const lessonIdx = mod.lessons.findIndex(l => l.id === currentLesson.id);

    if (lessonIdx < mod.lessons.length - 1) {
      setCurrentLesson(mod.lessons[lessonIdx + 1]);
    } else {
      const modIdx = modules.findIndex(m => m.id === mod.id);
      if (modIdx < modules.length - 1) {
        setCurrentLesson(modules[modIdx + 1].lessons[0]);
      } else {
        setCurrentLesson(null);
      }
    }
  }, [currentLesson]);

  const currentModule = currentLesson
    ? getLessonById(currentLesson.id)?.module
    : null;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-4 sm:p-8">
      {audioLoading && (
        <div className="max-w-3xl mx-auto mb-4 bg-indigo-900/50 border border-indigo-700 text-indigo-200 rounded-lg p-4 text-center">
          Loading audio samples...
        </div>
      )}
      {audioError && (
        <div className="max-w-3xl mx-auto mb-4 bg-red-900/50 border border-red-700 text-red-200 rounded-lg p-4 flex items-center justify-between">
          <span>{audioError}</span>
          <button onClick={() => setAudioError(null)} className="text-red-400 hover:text-red-200 ml-4 cursor-pointer">Dismiss</button>
        </div>
      )}
      {referenceCard ? (
        <ReferenceCard onBack={handleReferenceBack} />
      ) : earTraining ? (
        <EarTraining onDone={handleEarTrainingDone} />
      ) : quickDrill ? (
        <QuickDrill onDone={handleQuickDrillDone} />
      ) : currentLesson ? (
        <LessonView
          key={currentLesson.id}
          lesson={currentLesson}
          moduleName={currentModule?.title || ''}
          initialPhase={lessonInitialPhase}
          onBack={handleBack}
          onComplete={handleLessonComplete}
        />
      ) : (
        <Dashboard onSelectLesson={handleSelectLesson} onStartQuickDrill={handleStartQuickDrill} onStartEarTraining={handleStartEarTraining} onOpenReference={handleOpenReference} />
      )}
    </div>
  );
}

export default App;
