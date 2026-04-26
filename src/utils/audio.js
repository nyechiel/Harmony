import * as Tone from 'tone';

let sampler = null;
let samplerReady = false;
let samplerPromise = null;

const SAMPLES_BASE = 'https://tonejs.github.io/audio/salamander/';

function loadSampler() {
  if (samplerPromise) return samplerPromise;
  samplerPromise = new Promise((resolve, reject) => {
    sampler = new Tone.Sampler({
      urls: {
        A0: 'A0.mp3',
        C1: 'C1.mp3',
        'D#1': 'Ds1.mp3',
        'F#1': 'Fs1.mp3',
        A1: 'A1.mp3',
        C2: 'C2.mp3',
        'D#2': 'Ds2.mp3',
        'F#2': 'Fs2.mp3',
        A2: 'A2.mp3',
        C3: 'C3.mp3',
        'D#3': 'Ds3.mp3',
        'F#3': 'Fs3.mp3',
        A3: 'A3.mp3',
        C4: 'C4.mp3',
        'D#4': 'Ds4.mp3',
        'F#4': 'Fs4.mp3',
        A4: 'A4.mp3',
        C5: 'C5.mp3',
        'D#5': 'Ds5.mp3',
        'F#5': 'Fs5.mp3',
        A5: 'A5.mp3',
        C6: 'C6.mp3',
        'D#6': 'Ds6.mp3',
        'F#6': 'Fs6.mp3',
        A6: 'A6.mp3',
        C7: 'C7.mp3',
      },
      release: 1,
      baseUrl: SAMPLES_BASE,
      onload: () => {
        samplerReady = true;
        resolve();
      },
      onerror: (err) => {
        samplerPromise = null;
        reject(err);
      },
    }).toDestination();
  });
  return samplerPromise;
}

export async function ensureAudioReady() {
  if (Tone.getContext().state !== 'running') {
    await Tone.start();
  }
  if (!samplerReady) {
    await loadSampler();
  }
}

function getSampler() {
  return sampler;
}

export async function playNote(noteName, duration = '2n') {
  await ensureAudioReady();
  getSampler().triggerAttackRelease(noteName, duration);
}

export async function playNotes(noteNames, duration = '2n') {
  await ensureAudioReady();
  getSampler().triggerAttackRelease(noteNames, duration);
}

export async function playSequence(noteNames, interval = 0.5) {
  await ensureAudioReady();
  const s = getSampler();
  const now = Tone.now();
  noteNames.forEach((note, i) => {
    s.triggerAttackRelease(note, '2n', now + i * interval);
  });
}
