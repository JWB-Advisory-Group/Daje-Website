"use client";

import { useEffect, useState } from "react";
import { readSavedOrder, type SavedOrder } from "@/lib/saved-order";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function ThanksClient() {
  const [order, setOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = readSavedOrder();
      if (stored) setOrder(stored);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!order) {
    return (
      <div className="thanks-ticket thanks-ticket-empty">
        <span>We could not find a recent request on this device.</span>
        <small>That is fine — the text already left your phone.</small>
      </div>
    );
  }

  return (
    <div className="thanks-ticket" role="status" aria-live="polite">
      <div>
        <span>Your request</span>
        <strong>{order.id}</strong>
      </div>
      <div>
        <span>Pickup</span>
        <strong>{order.pickupLabel}</strong>
      </div>
      <div>
        <span>Items</span>
        <strong>
          {order.count} {order.count === 1 ? "item" : "items"}
        </strong>
      </div>
      <div>
        <span>Total estimate</span>
        <strong>{money.format(order.total)}</strong>
      </div>
    </div>
  );
}
