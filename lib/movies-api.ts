import { mockAllMovies } from "@/data/mock-content";
import type { Movie } from "@/types/movie";

export type MoviesQuery = {
  search?: string;
  year?: string;
  categories?: string[];
  actors?: string[];
  sortBy?: "year" | "title";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
};

export type MoviesResponse = {
  data: Movie[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

const DEFAULT_PAGE_SIZE = 8;

function normalizeSearch(s: string): string {
  return s.trim().toLowerCase();
}

function matchesSearch(movie: Movie, search: string): boolean {
  if (!search) return true;
  const q = normalizeSearch(search);
  const title = movie.title.toLowerCase();
  const description = (movie.description ?? "").toLowerCase();
  return title.includes(q) || description.includes(q);
}

function matchesYear(movie: Movie, year: string): boolean {
  if (!year) return true;
  const y = Number.parseInt(year, 10);
  if (Number.isNaN(y)) return true;
  return movie.year === y;
}

function matchesCategories(movie: Movie, categories: string[]): boolean {
  if (!categories.length) return true;
  return categories.some((c) => movie.genre.includes(c));
}

function matchesActors(movie: Movie, actors: string[]): boolean {
  if (!actors.length) return true;
  return actors.some((a) => movie.cast.includes(a));
}

function compareMovies(
  a: Movie,
  b: Movie,
  sortBy: "year" | "title",
  order: "asc" | "desc",
): number {
  const sortDirectionMultiplier = order === "asc" ? 1 : -1;
  if (sortBy === "year") {
    return sortDirectionMultiplier * (a.year - b.year);
  }
  return (
    sortDirectionMultiplier *
    a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
  );
}

export function getFilteredMovies(query: MoviesQuery): MoviesResponse {
  const {
    search = "",
    year = "",
    categories = [],
    actors = [],
    sortBy = "year",
    sortOrder = "desc",
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
  } = query;

  const filtered = mockAllMovies.filter(
    (movie) =>
      matchesSearch(movie, search) &&
      matchesYear(movie, year) &&
      matchesCategories(movie, categories) &&
      matchesActors(movie, actors),
  );

  const sorted = [...filtered].sort((a, b) =>
    compareMovies(a, b, sortBy, sortOrder),
  );

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * pageSize;
  const data = sorted.slice(start, start + pageSize);

  return {
    data,
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export function getMovieFilterOptions(): {
  years: number[];
  categories: string[];
  actors: string[];
} {
  const years = Array.from(new Set(mockAllMovies.map((m) => m.year))).sort(
    (a, b) => b - a,
  );

  const categories = Array.from(
    new Set(mockAllMovies.flatMap((m) => m.genre)),
  ).sort((a, b) => a.localeCompare(b));

  const actors = Array.from(new Set(mockAllMovies.flatMap((m) => m.cast))).sort(
    (a, b) => a.localeCompare(b),
  );

  return { years, categories, actors };
}
