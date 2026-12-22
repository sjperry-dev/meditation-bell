'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { tick } from './clock';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Bell() {
  const bellRef = useRef<HTMLAudioElement | null>(null);

  const playBell = () => {
    if (!bellRef.current) return;
    bellRef.current.currentTime = 0;
    bellRef.current.play().catch((err) => {
      console.warn('Unable to play bell audio', err);
    });
  };

  return (
    <>
      <button
        type="button"
        aria-label="Play meditation bell"
        onClick={playBell}
        style={{ cursor: 'pointer' }}
      >
        <Image src={prefix + '/bell.png'} alt="Meditation bell" width={120} height={120} priority />
      </button>
      <audio ref={bellRef} src={prefix + '/audio/meditationBell.mp3'} preload="auto" />
    </>
  );
}


export function BellTimer({ intervalMinutes }: { intervalMinutes: number }) {
  const period = intervalMinutes * 60000;
  const [seconds, setSeconds] = useState(period / 1000);
  const [running, setRunning] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const bell = useRef<HTMLAudioElement>(null);
  const deadline = useRef(0);
  const [previousPeriod, setPreviousPeriod] = useState(period);
  if (previousPeriod !== period) {
    setPreviousPeriod(period);
    setSeconds(period / 1000);
  }

  useEffect(() => {
    if (deadline.current) deadline.current = Date.now() + period;
  }, [period]);

  function ring() {
    const audio = bell.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
  }

  function start() {
    deadline.current = Date.now() + period;
    setSeconds(period / 1000);
    setRunning(true);
    ring();
  }

  useEffect(() => {
    if (!running) return;
    function update() {
      const result = tick(Date.now(), deadline.current, period);
      deadline.current = result.next;
      setSeconds(result.seconds);
      if (result.due) ring();
    }
    const timer = window.setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [period, running]);

  return (
    <>
      <div role="timer">{seconds}s left</div>
      <button type="button" onClick={start}
        className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
        aria-label={running ? 'Ring and restart timer' : 'Ring and start timer'}>
        <Image src={prefix + '/bell.png'} alt="" width={120} height={120} priority />
      </button>
      <audio ref={bell} src={prefix + '/audio/meditationBell.mp3'} preload="auto" />
      {blocked && <p role="alert">Audio unavailable. Allow sound and tap the bell again.</p>}
    </>
  );
}
