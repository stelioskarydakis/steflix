import { mockAllMovies } from "@/data/mock-content";
import type { Movie } from "@/types/movie";

const STORAGE_KEY = "steflix_watch_history";

export type WatchHistoryStorage = Record<string, Record<string, number>>;

function readStorage(): WatchHistoryStorage {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (
      parsed === null ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }
    const result: WatchHistoryStorage = {};
    for (const [userId, userData] of Object.entries(parsed)) {
      if (
        typeof userId !== "string" ||
        userData === null ||
        typeof userData !== "object" ||
        Array.isArray(userData)
      ) {
        continue;
      }
      result[userId] = {};
      for (const [movieIdStr, percent] of Object.entries(userData)) {
        const p = Number(percent);
        if (Number.isFinite(p) && p >= 0 && p <= 100) {
          result[userId][movieIdStr] = Math.round(p);
        }
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeStorage(data: WatchHistoryStorage): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getUserWatchHistory(userId: string): Record<string, number> {
  const data = readStorage();
  const user = data[userId];
  if (!user || typeof user !== "object") return {};
  return { ...user };
}

export function getMovieProgress(userId: string, movieId: number): number {
  const user = getUserWatchHistory(userId);
  const p = user[String(movieId)];
  return typeof p === "number" && Number.isFinite(p)
    ? Math.min(100, Math.max(0, p))
    : 0;
}

export function updateMovieProgress(
  userId: string,
  movieId: number,
  percent: number,
): void {
  const data = readStorage();
  const user = { ...(data[userId] ?? {}) };
  const p = Math.min(100, Math.max(0, Math.round(percent)));
  if (p <= 0 || p >= 100) {
    delete user[String(movieId)];
  } else {
    user[String(movieId)] = p;
  }
  writeStorage({ ...data, [userId]: user });
}

export function getContinueWatching(userId: string): Movie[] {
  const history = getUserWatchHistory(userId);
  const ids = Object.entries(history)
    .filter(([, p]) => p > 0)
    .map(([id]) => parseInt(id, 10))
    .filter((id) => Number.isInteger(id));
  ids.sort((a, b) => a - b);
  const byId = new Map(mockAllMovies.map((m) => [m.id, m]));
  return ids
    .map((id) => {
      const movie = byId.get(id);
      if (!movie) return null;
      const progress = history[String(id)] ?? 0;
      return { ...movie, watchProgress: progress };
    })
    .filter((m): m is Movie => m != null);
}
