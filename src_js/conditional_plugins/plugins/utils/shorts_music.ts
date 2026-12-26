// A short, original chiptune loop, synthesized so that there's no audio file to
// download. Notes are MIDI numbers; 0 is a rest.
const MELODY = [72, 76, 79, 76, 81, 79, 76, 0, 74, 77, 81, 77, 83, 81, 77, 0];
const BASS = [48, 48, 55, 55, 53, 53, 55, 55];
const STEP_SECONDS = 0.16;

/** Play the loop until the returned function is called. */
export function playShortsMusic(): () => void {
  if (typeof window.AudioContext !== 'function') {
    return () => {};
  }
  const context = new window.AudioContext();
  let step = 0;
  let nextStepTime = context.currentTime;

  const playNote = (
    note: number,
    type: OscillatorType,
    volume: number,
    seconds: number,
  ) => {
    if (note === 0) {
      return;
    }
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
    gain.gain.setValueAtTime(volume, nextStepTime);
    gain.gain.exponentialRampToValueAtTime(0.001, nextStepTime + seconds);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(nextStepTime);
    oscillator.stop(nextStepTime + seconds);
  };

  // Schedule notes a little ahead of time, so that timer jitter isn't heard.
  const schedule = () => {
    while (nextStepTime < context.currentTime + 0.3) {
      playNote(MELODY[step % MELODY.length], 'square', 0.04, STEP_SECONDS);
      if (step % 2 === 0) {
        playNote(BASS[(step / 2) % BASS.length], 'triangle', 0.1, 0.3);
      }
      step++;
      nextStepTime += STEP_SECONDS;
    }
  };
  schedule();
  const timer = window.setInterval(schedule, 100);

  return () => {
    window.clearInterval(timer);
    void context.close();
  };
}
