export const readingPanelEvent = 'mtrdesign:open-reading-panel';

// Il pannello vive nel widget flottante: footer e menu mobile lo aprono con un evento.
export function openReadingPanel() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(readingPanelEvent));
}
