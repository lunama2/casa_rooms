'use client';

import { useState } from 'react';
import styles from './SettingsTab.module.css';

interface Reminder {
  label: string;
  sub: string;
  defaultOn: boolean;
}

const REMINDERS: Reminder[] = [
  { label: 'Every 20 minutes', sub: 'Eyes — 20-20-20 rule', defaultOn: true },
  { label: 'Every 45 minutes', sub: 'Move — stretch or stand', defaultOn: true },
  { label: 'Every 90 minutes', sub: 'Breathe or focus break', defaultOn: false },
  { label: 'Afternoon slump (2–4 pm)', sub: 'Extra hydration + move prompt', defaultOn: true },
];

export default function SettingsTab() {
  const [enabled, setEnabled] = useState<boolean[]>(REMINDERS.map(r => r.defaultOn));

  const toggle = (i: number) => {
    setEnabled(prev => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  return (
    <div className={styles.panel}>
      <p className={styles.heading}>Reminder intervals</p>
      {REMINDERS.map((r, i) => (
        <div className={styles.row} key={r.label}>
          <div>
            <div className={styles.label}>{r.label}</div>
            <div className={styles.sub}>{r.sub}</div>
          </div>
          <button
            className={`${styles.toggle} ${enabled[i] ? styles.on : ''}`}
            onClick={() => toggle(i)}
            aria-pressed={enabled[i]}
            aria-label={r.label}
          >
            <div className={styles.knob} />
          </button>
        </div>
      ))}
      <p className={styles.note}>
        Toggles here are illustrative. In a real implementation, your OS notification permissions would be requested.
      </p>
    </div>
  );
}
