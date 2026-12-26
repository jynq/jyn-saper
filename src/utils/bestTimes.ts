export type BestTimes = Record<string, number>;

const STORAGE_KEY = "saper:best-times";

export function parseBestTimes(raw: string | null): BestTimes {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return {};
    return Object.fromEntries(
      Object.entries(data).filter(
        ([, seconds]) => Number.isFinite(seconds) && seconds >= 0,
      ),
    );
  } catch {
    return {};
  }
}

export function readBestTimes(): BestTimes {
  try {
    return parseBestTimes(localStorage.getItem(STORAGE_KEY));
  } catch {
    return {};
  }
}

export function writeBestTimes(times: BestTimes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(times));
  } catch {
    // Storage can be blocked or full; the game must still work.
  }
}
