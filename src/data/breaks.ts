export type TabName = 'move' | 'eyes' | 'breathe' | 'focus' | 'settings';

export interface Break {
  name: string;
  instruction: string;
  duration: number; // seconds
  durationLabel: string;
  iconBg: string;
  icon: string;
  desc: string;
}

export const BREAKS: Record<Exclude<TabName, 'settings'>, Break[]> = {
  move: [
    {
      name: 'Shoulder rolls',
      instruction: 'Sit up tall. Roll both shoulders forward 5 times, then backward 5 times. Squeeze your shoulder blades together at the back.',
      duration: 60,
      durationLabel: '1 min',
      iconBg: '#E1F5EE',
      icon: '🌀',
      desc: 'Release neck and shoulder tension from hunching.',
    },
    {
      name: 'Wrist stretches',
      instruction: 'Extend your right arm palm-up. Gently pull fingers down with your other hand. Hold 20s. Switch sides. Repeat twice.',
      duration: 90,
      durationLabel: '90 sec',
      iconBg: '#EEEDFE',
      icon: '✋',
      desc: 'Counter repetitive strain from typing and clicking.',
    },
    {
      name: 'Chair squats',
      instruction: 'Stand up from your chair, slowly sit back down without fully landing. Repeat 10 times. Activates circulation.',
      duration: 120,
      durationLabel: '2 min',
      iconBg: '#FAECE7',
      icon: '🪑',
      desc: 'Get blood flowing to your legs and lower body.',
    },
    {
      name: 'Neck side stretch',
      instruction: 'Tilt your right ear toward your right shoulder. Hold 15s. Then left. Roll your chin gently toward your chest.',
      duration: 60,
      durationLabel: '1 min',
      iconBg: '#EAF3DE',
      icon: '↔',
      desc: 'Ease the stiffness from looking at a screen.',
    },
  ],
  eyes: [
    {
      name: '20-20-20 rule',
      instruction: 'Look away from your screen. Find something 20 feet (6m) away — a window, a wall, a plant. Focus on it for 20 seconds.',
      duration: 20,
      durationLabel: '20 sec',
      iconBg: '#E6F1FB',
      icon: '👁',
      desc: 'The classic optometrist-approved eye reset.',
    },
    {
      name: 'Palming',
      instruction: 'Rub your palms together briskly until warm. Cup them gently over closed eyes without pressing. Breathe and hold.',
      duration: 60,
      durationLabel: '1 min',
      iconBg: '#FAEEDA',
      icon: '🤲',
      desc: 'Rest your eyes in total darkness and warmth.',
    },
    {
      name: 'Eye circles',
      instruction: 'Close your eyes. Slowly move them in a wide clockwise circle 5 times, then counter-clockwise. Blink rapidly after.',
      duration: 45,
      durationLabel: '45 sec',
      iconBg: '#FBEAF0',
      icon: '🔄',
      desc: 'Exercises your extraocular muscles gently.',
    },
    {
      name: 'Blinking reset',
      instruction: 'Consciously blink 10 times, slowly and fully. This recoats your eyes with tears and resets dry-eye tension.',
      duration: 20,
      durationLabel: '20 sec',
      iconBg: '#E1F5EE',
      icon: '✨',
      desc: 'Screen use cuts blink rate by up to 60%.',
    },
  ],
  breathe: [
    {
      name: 'Box breathing',
      instruction: 'Inhale for 4 counts. Hold for 4. Exhale for 4. Hold for 4. Repeat 4 cycles. Used by athletes and first responders.',
      duration: 96,
      durationLabel: '90 sec',
      iconBg: '#EEEDFE',
      icon: '⬜',
      desc: 'Calm your nervous system in under 2 minutes.',
    },
    {
      name: '4-7-8 breath',
      instruction: 'Inhale through your nose for 4 counts. Hold for 7. Exhale slowly through your mouth for 8. Repeat 3 times.',
      duration: 57,
      durationLabel: '1 min',
      iconBg: '#E1F5EE',
      icon: '💨',
      desc: "Dr. Weil's relaxation breathing technique.",
    },
    {
      name: 'Belly breath',
      instruction: 'Place one hand on your belly. Inhale slowly through your nose, feeling your belly expand. Exhale fully. Repeat 6 times.',
      duration: 60,
      durationLabel: '1 min',
      iconBg: '#EAF3DE',
      icon: '🌿',
      desc: 'Activate your parasympathetic rest response.',
    },
    {
      name: 'Sigh release',
      instruction: 'Take a full deep inhale. Then inhale a tiny bit more. Open your mouth and let it all go in one long exhale. Repeat 3×.',
      duration: 30,
      durationLabel: '30 sec',
      iconBg: '#FAECE7',
      icon: '😮‍💨',
      desc: 'The physiological sigh — fastest stress relief.',
    },
  ],
  focus: [
    {
      name: 'Gratitude pause',
      instruction: 'Think of one specific thing that went well today. It can be tiny. Write it down or just hold it in your mind for 30 seconds.',
      duration: 30,
      durationLabel: '30 sec',
      iconBg: '#FAEEDA',
      icon: '🌤',
      desc: 'Rewire toward positive bias with a brief reflection.',
    },
    {
      name: 'Digital declutter',
      instruction: "Close every tab you haven't touched in the last hour. Archive two emails. Clear one notification badge. Then breathe.",
      duration: 120,
      durationLabel: '2 min',
      iconBg: '#E6F1FB',
      icon: '🗂',
      desc: 'A clean workspace lowers cognitive load.',
    },
    {
      name: 'Grounding check',
      instruction: 'Name 5 things you can see. 4 you can touch. 3 you can hear. 2 you can smell. 1 you can taste. The 5-4-3-2-1 technique.',
      duration: 90,
      durationLabel: '90 sec',
      iconBg: '#FBEAF0',
      icon: '🌍',
      desc: 'Return from screen-world to your physical body.',
    },
    {
      name: 'Hydration reminder',
      instruction: "Get up and drink a full glass of water. No sipping — drink it. Your brain is 73% water and focus drops when dehydrated.",
      duration: 60,
      durationLabel: '1 min',
      iconBg: '#E1F5EE',
      icon: '💧',
      desc: 'Even mild dehydration impairs concentration.',
    },
  ],
};

export const GUIDED_STEPS: Record<string, string[]> = {
  'Box breathing': ['Inhale... 1, 2, 3, 4', 'Hold... 1, 2, 3, 4', 'Exhale... 1, 2, 3, 4', 'Hold... 1, 2, 3, 4'],
  '4-7-8 breath': ['Inhale through nose... 4 counts', 'Hold... 7 counts', 'Exhale through mouth... 8 counts'],
  'Eye circles': ['Clockwise... slow circles', 'Counter-clockwise... slow circles', 'Blink rapidly to finish'],
};

export const TABS: { id: TabName; label: string }[] = [
  { id: 'move', label: 'Move' },
  { id: 'eyes', label: 'Eyes' },
  { id: 'breathe', label: 'Breathe' },
  { id: 'focus', label: 'Focus' },
  { id: 'settings', label: 'Reminders' },
];
