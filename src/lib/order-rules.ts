// ============================================================
//  ORDER TIMING RULES
//
//  These numbers control the minimum lead time Daje will accept
//  for pre-orders. Change them here once and the order page,
//  the lead-time message, and the SMS draft all stay in sync.
//
//    standardNoticeDays
//      Minimum calendar days for any pre-order (bread, plain
//      bomboloni, small croissant orders). Currently 3 - the
//      rules cards customers see say 3 business days for bulk
//      croissants, so 3 days is the floor we promise everywhere.
//
//    specialOrderBufferDays
//      Minimum calendar days for special-order items
//      (focaccia trays, antipasto boards). Currently 5.
//
//    croissantBulkQuantity / croissantBulkBusinessDays
//      6+ croissants are made to order and require 3 business
//      days of lead time (skips Mondays when the shop is closed).
// ============================================================

export const orderTimingRules = {
  standardNoticeDays: 3,
  specialOrderBufferDays: 5,
  croissantBulkQuantity: 6,
  croissantBulkBusinessDays: 3,
} as const;

export type OrderScheduleType = "one-time" | "weekly" | "monthly" | "daily" | "holiday";

export type BulkTimingRule = {
  group: string;
  label: string;
  minQty: number;
  businessDays: number;
};

export type CartTimingLine = {
  qty: number;
  noticeDays: number;
  isSpecialOrder?: boolean;
  bulkRule?: BulkTimingRule;
};

export type OrderLeadTime = {
  minDate: Date;
  minDateValue: string;
  reasons: string[];
};

export function startOfToday(referenceDate = new Date()) {
  const today = new Date(referenceDate);
  today.setHours(0, 0, 0, 0);
  return today;
}

export function addCalendarDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isDajeOpenDay(date: Date) {
  return date.getDay() !== 1;
}

export function nextDajeOpenDate(date: Date) {
  let next = new Date(date);
  while (!isDajeOpenDay(next)) {
    next = addCalendarDays(next, 1);
  }
  return next;
}

export function addDajeBusinessDays(date: Date, days: number) {
  let next = new Date(date);
  let added = 0;
  while (added < days) {
    next = addCalendarDays(next, 1);
    if (isDajeOpenDay(next)) added += 1;
  }
  return nextDajeOpenDate(next);
}

export function dateToInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function inputValueToDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

function maxDate(dates: Date[]) {
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

function formatPolicyDays(days: number, kind: "calendar" | "business") {
  return `${days} ${kind} day${days === 1 ? "" : "s"}`;
}

export function getOrderLeadTime(lines: CartTimingLine[], scheduleType: OrderScheduleType, referenceDate = new Date()): OrderLeadTime {
  const today = startOfToday(referenceDate);
  const scheduleNeedsSpecialBuffer = scheduleType === "holiday";
  const hasSpecialOrderLine = lines.some((line) => line.isSpecialOrder || line.noticeDays >= orderTimingRules.specialOrderBufferDays);
  const maxLineNoticeDays = lines.reduce<number>((max, line) => Math.max(max, line.noticeDays), orderTimingRules.standardNoticeDays);
  const requiredCalendarDays = Math.max(
    maxLineNoticeDays,
    scheduleNeedsSpecialBuffer ? orderTimingRules.specialOrderBufferDays : orderTimingRules.standardNoticeDays,
  );
  const requiredDates = [addCalendarDays(today, requiredCalendarDays)];
  const reasons: string[] = [];

  if (requiredCalendarDays >= orderTimingRules.specialOrderBufferDays) {
    if (hasSpecialOrderLine && scheduleNeedsSpecialBuffer) {
      reasons.push(`Special-order items and holiday/event requests require at least ${formatPolicyDays(orderTimingRules.specialOrderBufferDays, "calendar")}.`);
    } else if (scheduleNeedsSpecialBuffer) {
      reasons.push(`Holiday/event requests use Daje's ${formatPolicyDays(orderTimingRules.specialOrderBufferDays, "calendar")} special-order buffer.`);
    } else {
      reasons.push(`Special-order items require at least ${formatPolicyDays(orderTimingRules.specialOrderBufferDays, "calendar")} before pickup.`);
    }
  } else {
    reasons.push(`Standard pre-orders need at least ${formatPolicyDays(orderTimingRules.standardNoticeDays, "calendar")} before pickup so Daje can confirm and bake fresh.`);
  }

  const bulkGroups = new Map<string, BulkTimingRule & { count: number }>();

  for (const line of lines) {
    if (!line.bulkRule) continue;

    const current = bulkGroups.get(line.bulkRule.group);
    if (current) {
      current.count += line.qty;
      current.minQty = Math.min(current.minQty, line.bulkRule.minQty);
      current.businessDays = Math.max(current.businessDays, line.bulkRule.businessDays);
    } else {
      bulkGroups.set(line.bulkRule.group, { ...line.bulkRule, count: line.qty });
    }
  }

  for (const rule of bulkGroups.values()) {
    if (rule.count < rule.minQty) continue;

    requiredDates.push(addDajeBusinessDays(today, rule.businessDays));
    reasons.push(
      `${rule.minQty}+ ${rule.label.toLowerCase()} require ${formatPolicyDays(rule.businessDays, "business")} of Daje lead time.`,
    );
  }

  const minDate = nextDajeOpenDate(maxDate(requiredDates));

  return {
    minDate,
    minDateValue: dateToInputValue(minDate),
    reasons,
  };
}
