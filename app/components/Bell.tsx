'use client';

import Image from 'next/image';
import { useRef,useState,useEffect } from 'react';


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
        <Image src="/bell.png" alt="Meditation bell" width={120} height={120} priority />
      </button>
      <audio ref={bellRef} src="/audio/meditationBell.mp3" preload="auto" />
    </>
  );
}


type BellTimerProps = { intervalMinutes: number };


export function BellTimer({ intervalMinutes }: BellTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(intervalMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const bellRef = useRef<HTMLAudioElement | null>(null);

  const ringBell = () => {
    const audio = bellRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(console.warn);
  };

  useEffect(() => {
    setSecondsLeft(intervalMinutes * 60);
  }, [intervalMinutes]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || secondsLeft !== 0) return;
    bellRef.current?.play();
    setSecondsLeft(intervalMinutes * 60); // loop
  }, [secondsLeft, intervalMinutes, isRunning]);

  return (
    <>
      <div>{secondsLeft}s left</div>
      <button
        type="button"
        aria-label="Play meditation bell"
        onClick={() => {
          ringBell()
          setIsRunning(true);
          setSecondsLeft(intervalMinutes*60)
        }}
        style={{ cursor: "pointer" }}
      >
        <Image src="/bell.png" alt="Meditation bell" width={120} height={120} priority />
      </button>
      <audio ref={bellRef} src="/audio/meditationBell.mp3" preload="auto" />
    </>
  );
}


/**LOGIC
 * if timer == 0, bell rings
 * timer is dictated by dropdown menu interval minutes (60 x interval minutes = seconds till bell rings)
 * two states, counter 0, and counter not 0
 * of counter 0, ring else dont ring
 * i want a function that is always listening
 * clicking bell resets timer to intervalMinutes x 60
 */
