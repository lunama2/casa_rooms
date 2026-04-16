import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Microbreaks',
  description: 'Short, intentional pauses to protect your body and mind during long screen sessions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
