import React from 'react';

/**
 * Scrolls cleanly to a vertical offset using the browser's native compositor.
 */
export function smoothScrollTo(y: number, instant = false): void {
  window.scrollTo({
    top: Math.max(0, y),
    behavior: instant ? 'auto' : 'smooth',
  });
}

/**
 * Lightweight no-op coordinator so user-controlled native compositor scrolling
 * runs unhindered while ScrollReveal drives smooth reveal animations.
 */
export const SmoothScrollController: React.FC = () => null;
