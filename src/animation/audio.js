// Called only after the visitor presses the sound control.
export function createSoundtrack(AudioEngine) {
  const audio = new AudioEngine();
  const master = audio.createGain();
  master.gain.value = 0;
  master.connect(audio.destination);
  let tick = 0;
  let loop;
  function note(hz, amount, length, delay) {
    const start = audio.currentTime + delay,
      osc = audio.createOscillator(),
      gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = hz;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(amount, start + length * 0.23);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }
  function music() {
    const chord = [
      [110, 164.81, 246.94, 329.63, 554.37],
      [98, 146.83, 220, 369.99, 493.88],
      [82.41, 123.47, 196, 293.66, 440],
      [73.42, 110, 164.81, 246.94, 369.99],
    ][tick++ % 4];
    chord.forEach((f, i) => note(f, 0.069 - i * 0.009, 8.3 - i * 0.37, i * 0.37));
    note(chord[3] * 2, 0.011, 3, 2.84);
  }

  function setPlaying(playing) {
    clearInterval(loop);
    if (playing) {
      audio.resume();
      music();
      loop = setInterval(music, 4550);
    }
    master.gain.setTargetAtTime(playing ? 0.74 : 0, audio.currentTime, 0.08);
  }
  return {
    setPlaying,
    chime() {
      note(659.26, 0.055, 1.2, 0);
    },
    sleep() {
      audio.suspend();
    },
    wake() {
      audio.resume();
    },
    dispose() {
      clearInterval(loop);
      audio.close();
    },
  };
}
