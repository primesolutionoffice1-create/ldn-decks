'use client';

import { useLayoutEffect, useRef } from 'react';
import { leadRequestMessage, readVisitPaidSignals } from '../lib/leadRequestMessage.js';

// The submitted field name stays "message". The server markup is the organic
// prefill. Before paint, a paid visit (gclid or utm_medium cpc/ppc/paid)
// updates the uncontrolled input. A later render does not reset defaultValue.
export function syncLeadRequestMessage(node, service) {
  if (!node) return;
  node.value = leadRequestMessage(service, readVisitPaidSignals());
}

export default function LeadRequestMessageInput({ service }) {
  const ref = useRef(null);
  const organicMessage = leadRequestMessage(service);

  useLayoutEffect(() => {
    syncLeadRequestMessage(ref.current, service);
  }, [service]);

  return (
    <input
      ref={ref}
      type="hidden"
      name="message"
      defaultValue={organicMessage}
    />
  );
}
