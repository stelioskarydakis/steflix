const STORAGE_KEY = "steflix_my_list";

export type MyListStorage = Record<string, number[]>;

function readStorage(): MyListStorage {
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
    const result: MyListStorage = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof key === "string" && Array.isArray(value)) {
        result[key] = value.filter(
          (id): id is number => typeof id === "number" && Number.isInteger(id),
        );
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeStorage(data: MyListStorage): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getSavedMovieIds(userId: string): number[] {
  const data = readStorage();
  const ids = data[userId];
  return Array.isArray(ids) ? [...ids] : [];
}

export function isMovieSaved(userId: string, movieId: number): boolean {
  const ids = getSavedMovieIds(userId);
  return ids.includes(movieId);
}

export function toggleSavedMovie(userId: string, movieId: number): number[] {
  const data = readStorage();
  const current = data[userId];
  const ids = Array.isArray(current) ? [...current] : [];
  const index = ids.indexOf(movieId);
  const next =
    index === -1 ? [...ids, movieId] : ids.filter((_, i) => i !== index);
  writeStorage({ ...data, [userId]: next });
  return next;
}

export function getSavedMovies<T extends { id: number }>(
  userId: string,
  movies: T[],
): T[] {
  const savedIds = getSavedMovieIds(userId);
  const byId = new Map(movies.map((m) => [m.id, m]));
  return savedIds
    .map((id) => byId.get(id))
    .filter((m): m is T => m !== undefined);
}
