import { useEffect, useRef, useState } from 'react';
import { createSoundtrack } from '../animation/audio';

const AudioEngine = window.AudioContext || window.webkitAudioContext;

export function useSound() {
  const soundtrack = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () => () => {
      soundtrack.current?.dispose();
      soundtrack.current = null;
    },
    [],
  );

  useEffect(() => {
    if (!playing) return;
    const onVisibility = () => {
      if (document.hidden) soundtrack.current?.sleep();
      else soundtrack.current?.wake();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [playing]);

  function toggle() {
    soundtrack.current ??= createSoundtrack(AudioEngine);
    soundtrack.current.setPlaying(!playing);
    setPlaying(!playing);
  }

  return {
    supported: Boolean(AudioEngine),
    playing,
    toggle,
    chime() {
      if (playing) soundtrack.current?.chime();
    },
  };
}
