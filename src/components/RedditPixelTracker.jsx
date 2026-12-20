"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  trackRedditEstimateFormStart,
  trackRedditPageVisit,
  trackRedditPhoneClick,
  trackRedditViewContent,
} from '@/lib/redditTracking';

function formLocationFromEvent(event) {
  const form = event.target?.closest?.('form[data-form-location]');
  if (!form) return '';
  const field = event.target;
  if (!field || field === form) return '';
  if (field.getAttribute?.('aria-hidden') === 'true' || field.tabIndex === -1) return '';
  if (['hidden', 'submit', 'button'].includes(field.type)) return '';
  return form.dataset.formLocation || 'estimate_form';
}

export default function RedditPixelTracker() {
  const pathname = usePathname();
  useEffect(() => {
    const track = () => {
      void trackRedditPageVisit().catch(() => {});
      void trackRedditViewContent().catch(() => {});
    };
    const onFormIntent = (event) => {
      const formLocation = formLocationFromEvent(event);
      if (!formLocation) return;
      void trackRedditEstimateFormStart({ formLocation }).catch(() => {});
    };
    const onPhoneClick = (event) => {
      const link = event.target?.closest?.('a');
      const href = link?.getAttribute?.('href') || '';
      if (!href.toLowerCase().startsWith('tel' + ':')) return;
      void trackRedditPhoneClick().catch(() => {});
    };
    track();
    window.addEventListener('ldn:consent-accepted', track);
    document.addEventListener('focusin', onFormIntent, true);
    document.addEventListener('input', onFormIntent, true);
    document.addEventListener('click', onPhoneClick, true);
    return () => {
      window.removeEventListener('ldn:consent-accepted', track);
      document.removeEventListener('focusin', onFormIntent, true);
      document.removeEventListener('input', onFormIntent, true);
      document.removeEventListener('click', onPhoneClick, true);
    };
  }, [pathname]);
  return null;
}
