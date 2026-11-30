"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackRedditPageVisit } from '@/lib/redditTracking';

export default function RedditPixelTracker() {
  const pathname = usePathname();
  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    const track = () => { void trackRedditPageVisit().catch(() => {}); };
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(track, { timeout: 4000 });
    } else {
      timeoutId = window.setTimeout(track, 1500);
    }
    const onConsent = () => track();
    window.addEventListener('ldn:consent-accepted', onConsent);
    return () => {
      window.removeEventListener('ldn:consent-accepted', onConsent);
      if (idleId && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [pathname]);
  return null;
}
