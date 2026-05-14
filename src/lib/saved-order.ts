export type SavedOrder = {
  id: string;
  createdAt: string;
  pickupLabel: string;
  total: number;
  count: number;
};

const STORAGE_KEY = "daje:lastOrder";
const ORDER_ID_PATTERN = /^DAJE-[A-Z0-9-]{5,24}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isSavedOrder(value: unknown): value is SavedOrder {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    ORDER_ID_PATTERN.test(value.id) &&
    typeof value.createdAt === "string" &&
    !Number.isNaN(Date.parse(value.createdAt)) &&
    typeof value.pickupLabel === "string" &&
    value.pickupLabel.length > 0 &&
    value.pickupLabel.length <= 120 &&
    typeof value.total === "number" &&
    Number.isFinite(value.total) &&
    value.total >= 0 &&
    value.total <= 10000 &&
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    value.count <= 500
  );
}

function getStorage(storage?: Storage) {
  if (storage) return storage;
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export function readSavedOrder(storage?: Storage): SavedOrder | null {
  try {
    const currentStorage = getStorage(storage);
    const stored = currentStorage?.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);
    return isSavedOrder(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeSavedOrder(order: SavedOrder, storage?: Storage) {
  if (!isSavedOrder(order)) return;

  try {
    getStorage(storage)?.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    /* localStorage can be unavailable in hardened/private contexts. */
  }
}
