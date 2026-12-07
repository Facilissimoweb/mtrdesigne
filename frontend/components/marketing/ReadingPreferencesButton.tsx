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
      className={className}
      onClick={() => {
        onOpen?.();
        openReadingPanel();
      }}
      type="button"
    >
      {label}
    </button>
  );
}
