'use client';

import { Break } from '@/data/breaks';
import styles from './BreakCard.module.css';

interface Props {
  breakItem: Break;
  selected: boolean;
  onSelect: (b: Break) => void;
}

export default function BreakCard({ breakItem, selected, onSelect }: Props) {
  return (
    <div
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={() => onSelect(breakItem)}
    >
      <div className={styles.icon} style={{ background: breakItem.iconBg }}>
        {breakItem.icon}
      </div>
      <div className={styles.title}>{breakItem.name}</div>
      <div className={styles.desc}>{breakItem.desc}</div>
      <div className={styles.duration}>{breakItem.durationLabel}</div>
    </div>
  );
}
