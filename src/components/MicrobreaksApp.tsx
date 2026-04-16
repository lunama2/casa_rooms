'use client';

import { useState } from 'react';
import { BREAKS, TABS, TabName, Break } from '@/data/breaks';
import BreakCard from './BreakCard';
import TimerSection from './TimerSection';
import SettingsTab from './SettingsTab';
import styles from './MicrobreaksApp.module.css';

const MAX_STREAK = 8;

export default function MicrobreaksApp() {
  const [activeTab, setActiveTab] = useState<TabName>('move');
  const [selectedBreak, setSelectedBreak] = useState<Break | null>(null);
  const [breaksDone, setBreaksDone] = useState(0);

  const handleTabSwitch = (tab: TabName) => {
    setActiveTab(tab);
    setSelectedBreak(null);
  };

  const handleBreakSelect = (b: Break) => {
    setSelectedBreak(b);
  };

  const handleComplete = () => {
    setBreaksDone(prev => Math.min(prev + 1, MAX_STREAK));
  };

  const breakList = activeTab !== 'settings' ? BREAKS[activeTab] : [];

  return (
    <div className={styles.app}>
      <h2 className="sr-only">
        Tech wellness microbreaks app — choose a break type, set a timer, and track your daily streak
      </h2>

      <div className={styles.header}>
        <h1>Microbreaks</h1>
        <p>Short, intentional pauses to protect your body and mind during long screen sessions.</p>
      </div>

      <div className={styles.streak}>
        <span className={styles.streakLabel}>Today&apos;s breaks</span>
        <div className={styles.streakDots}>
          {Array.from({ length: MAX_STREAK }, (_, i) => (
            <div key={i} className={`${styles.dot} ${i < breaksDone ? styles.dotDone : ''}`} />
          ))}
        </div>
      </div>

      <div className={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
            onClick={() => handleTabSwitch(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'settings' ? (
        <SettingsTab />
      ) : (
        <div className={styles.grid}>
          {breakList.map(b => (
            <BreakCard
              key={b.name}
              breakItem={b}
              selected={selectedBreak?.name === b.name}
              onSelect={handleBreakSelect}
            />
          ))}
        </div>
      )}

      {selectedBreak && activeTab !== 'settings' && (
        <TimerSection
          key={selectedBreak.name}
          selected={selectedBreak}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}
