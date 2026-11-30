"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { denyOpenAIMeasurement, initializeOpenAIMeasurement, hasOpenAIConsent } from '@/lib/openaiTracking';

import { captureAttributionContext } from '@/lib/clickIds';
import { trackChatGPTArrival } from '@/lib/tracking';

export default function OpenAIMeasurement() {
  const pathname = usePathname();
  useEffect(() => {
    const capture = () => {
      captureAttributionContext();
      if (process.env.NEXT_PUBLIC_OPENAI_MEASUREMENT_ENABLED === 'true'
          && process.env.NEXT_PUBLIC_OPENAI_AAM_PRIVACY_APPROVED === 'true' && hasOpenAIConsent()) {
        trackChatGPTArrival();
      }
    };
    const loadSdk = () => { void initializeOpenAIMeasurement().catch(() => {}); };
    capture();
    let idleId = 0;
    let timeoutId = 0;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(loadSdk, { timeout: 4000 });
    } else {
      timeoutId = window.setTimeout(loadSdk, 1500);
    }
    const onConsent = () => { capture(); loadSdk(); };
    window.addEventListener('ldn:consent-accepted', onConsent);
    window.addEventListener('ldn:consent-declined', denyOpenAIMeasurement);
    return () => {
      window.removeEventListener('ldn:consent-accepted', onConsent);
      window.removeEventListener('ldn:consent-declined', denyOpenAIMeasurement);
      if (idleId && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [pathname]);
  return null;
}
