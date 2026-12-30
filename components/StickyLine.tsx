'use client';

import { CONTACT } from '@/lib/site';
import { trackLineClick } from '@/analytics/events';

export function StickyLine() {
  return (
    <a
      className="sticky-line"
      href={CONTACT.lineFloatUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLineClick('sticky')}
    >
      <span className="sticky-line-badge" aria-hidden="true">LINE</span>
      <span className="sticky-line-text">LINEで無料相談</span>
    </a>
  );
}
