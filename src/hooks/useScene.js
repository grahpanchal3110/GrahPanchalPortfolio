import { useEffect, useRef, useState } from 'react';
import { createScene } from '../animation/scene';

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

export function useScene(globe) {
  const hero = useRef(null);
  const stars = useRef(null);
  const cube = useRef(null);
  const scene = useRef(null);
  const [reduced, setReduced] = useState(motionPreference.matches);
  const [manualPause, setManualPause] = useState(null);
  const paused = manualPause ?? reduced;

  useEffect(() => {
    const onChange = (e) => setReduced(e.matches);
    motionPreference.addEventListener('change', onChange);
    const instance = createScene({
      hero: hero.current,
      stars: stars.current,
      cube: cube.current,
      globe: globe.current,
    });
    scene.current = instance;
    return () => {
      motionPreference.removeEventListener('change', onChange);
      instance.dispose();
      scene.current = null;
    };
  }, [globe]);

  useEffect(() => {
    scene.current?.setPaused(paused);
    document.body.classList.toggle('paused', paused);
    return () => document.body.classList.remove('paused');
  }, [paused]);

  function point(event) {
    if (event.pointerType === 'touch') return;
    scene.current?.move(
      (2 * event.clientX) / window.innerWidth - 1,
      (2 * event.clientY) / window.innerHeight - 1,
    );
  }

  return {
    hero,
    stars,
    cube,
    paused,
    point,
    resetPointer: () => scene.current?.move(0, 0),
    spin: () => scene.current?.spin(),
    toggleMotion: () => setManualPause(!paused),
  };
}
