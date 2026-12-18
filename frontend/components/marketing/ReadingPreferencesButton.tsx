'use client';

import { openReadingPanel } from '@/lib/reading';

type Props = {
  className?: string;
  label?: string;
  onOpen?: () => void;
};

export default function ReadingPreferencesButton({
  className,
  label = 'Accessibilità',
  onOpen,
}: Props) {
  return (
    <button
      aria-label={label}
      className={`reading-preferences-button${className ? ` ${className}` : ''}`}
      onClick={() => {
        onOpen?.();
        openReadingPanel();
      }}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="currentColor"
        height="20"
        viewBox="0 0 24 24"
        width="20"
      >
        <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
      </svg>
    </button>
  );
}