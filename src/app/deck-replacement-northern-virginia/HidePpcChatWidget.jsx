'use client';

import { useEffect } from 'react';

// Route-scoped: keep the third-party chat bubble off this PPC page so it
// cannot cover the click-to-call CTA. Does not change the global widget loader.
export default function HidePpcChatWidget() {
  useEffect(() => {
    const style = document.createElement('style');
    style.setAttribute('data-ppc-hide-chat', 'true');
    style.textContent = `
      #xapp-js,
      iframe[src*="xapp"],
      [id*="xapp"],
      [class*="xapp"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  return null;
}
