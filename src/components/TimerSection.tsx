'use client';

import { useEffect, useRef, useState } from 'react';
import { Break, GUIDED_STEPS } from '@/data/breaks';
import styles from './TimerSection.module.css';

interface Props {
  selected: Break;
  onComplete: () => void;
}

function formatTime(s: number): string {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function TimerSection({ selected, onComplete }: Props) {
  const [remaining, setRemaining] = useState(selected.duration);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completedRef = useRef(false);

  // Reset when selected break changes
  useEffect(() => {
    clearInterval(timerRef.current!);
    clearInterval(stepRef.current!);
    setRemaining(selected.duration);
    setRunning(false);
    setDone(false);
    setStepIndex(0);
    completedRef.current = false;
  }, [selected]);

  const stop = () => {
    clearInterval(timerRef.current!);
    clearInterval(stepRef.current!);
  };

  const start = () => {
    if (done) return;

    if (running) {
      stop();
      setRunning(false);
      return;
    }

    setRunning(true);

    const steps = GUIDED_STEPS[selected.name];
    if (steps) {
      const stepDuration = Math.floor((selected.duration / steps.length) * 1000);
      stepRef.current = setInterval(() => {
        setStepIndex(i => (i + 1) % steps.length);
      }, stepDuration);
    }

    timerRef.current = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          clearInterval(stepRef.current!);
          setRunning(false);
          setDone(true);
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const reset = () => {
    stop();
    setRemaining(selected.duration);
    setRunning(false);
    setDone(false);
    setStepIndex(0);
    completedRef.current = false;
  };

  const progress = Math.round((1 - remaining / selected.duration) * 100);
  const steps = GUIDED_STEPS[selected.name];
  const currentStep = steps ? steps[stepIndex] : '';

  return (
    <div className={styles.section}>
      <div className={styles.name}>{selected.name}</div>
      <div className={styles.instruction}>{selected.instruction}</div>
      {currentStep && !done && (
        <div className={styles.stepDisplay}>{currentStep}</div>
      )}
      <div className={styles.timerDisplay}>{formatTime(remaining)}</div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>
      {done && <div className={styles.doneMsg}>Break complete — nice work!</div>}
      <div className={styles.controls}>
        <button className={styles.btn} onClick={start} disabled={done}>
          {done ? 'Done' : running ? 'Pause' : remaining < selected.duration ? 'Resume' : 'Start'}
        </button>
        <button className={styles.btn} onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
