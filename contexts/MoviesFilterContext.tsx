"use client";

import type { Movie } from "@/types/movie";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useDebouncedCallback } from "use-debounce";

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  const data = await res.json();
  return data as T;
}

const SEARCH_DEBOUNCE_MS = 300;
const DEFAULT_PAGE_SIZE = 8;

export type SortBy = "year" | "title";
export type SortOrder = "asc" | "desc";

export type MoviesFilterState = {
  search: string;
  year: string;
  actor: string;
  categories: string[];
  sortBy: SortBy;
  sortOrder: SortOrder;
  page: number;
};

export type MovieFilterOptions = {
  years: number[];
  categories: string[];
  actors: string[];
};

type MoviesResponse = {
  data: Movie[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

function parseStateFromSearchParams(
  searchParams: URLSearchParams,
): MoviesFilterState {
  return {
    search: searchParams.get("search") ?? "",
    year: searchParams.get("year") ?? "",
    actor: searchParams.get("actor") ?? "",
    categories: (searchParams.get("categories") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    sortBy:
      (searchParams.get("sortBy") as SortBy) === "title" ? "title" : "year",
    sortOrder:
      (searchParams.get("sortOrder") as SortOrder) === "asc" ? "asc" : "desc",
    page: Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1),
  };
}

function stateToParams(state: MoviesFilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.search) params.set("search", state.search);
  if (state.year) params.set("year", state.year);
  if (state.actor) params.set("actor", state.actor);
  if (state.categories.length)
    params.set("categories", state.categories.join(","));
  if (state.sortBy !== "year") params.set("sortBy", state.sortBy);
  if (state.sortOrder !== "desc") params.set("sortOrder", state.sortOrder);
  if (state.page > 1) params.set("page", String(state.page));
  return params;
}

type MoviesFilterContextValue = {
  state: MoviesFilterState;
  searchInput: string;
  setSearchInput: (value: string) => void;
  setYear: (year: string) => void;
  setActor: (actor: string) => void;
  setCategories: (categories: string[]) => void;
  toggleCategory: (category: string) => void;
  setSortBy: (sortBy: SortBy) => void;
  setSortOrder: (sortOrder: SortOrder) => void;
  setPage: (page: number) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
  filterOptions: MovieFilterOptions | null;
  filterOptionsLoading: boolean;
  movies: Movie[];
  total: number;
  totalPages: number;
  page: number;
  pageSize: number;
  moviesLoading: boolean;
  moviesError: string | null;
};

const MoviesFilterContext = createContext<MoviesFilterContextValue | null>(
  null,
);

export function MoviesFilterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const state = useMemo(
    () => parseStateFromSearchParams(searchParams),
    [searchParams],
  );

  const [searchInput, setSearchInput] = useState(state.search);
  const [filterOptions, setFilterOptions] = useState<MovieFilterOptions | null>(
    null,
  );
  const [filterOptionsLoading, setFilterOptionsLoading] = useState(true);
  const [moviesResponse, setMoviesResponse] = useState<MoviesResponse | null>(
    null,
  );
  const [moviesLoading, setMoviesLoading] = useState(true);
  const [moviesError, setMoviesError] = useState<string | null>(null);

  const latestStateRef = useRef(state);

  useEffect(() => {
    latestStateRef.current = state;
  }, [state]);

  useEffect(() => {
    const id = setTimeout(() => setSearchInput(state.search), 0);
    return () => clearTimeout(id);
  }, [state.search]);

  const updateUrl = useCallback(
    (next: Partial<MoviesFilterState>) => {
      const current = latestStateRef.current;
      const merged: MoviesFilterState = { ...current, ...next };
      if (next.page !== undefined && next.page === 1 && current.page !== 1) {
        merged.page = 1;
      }
      const params = stateToParams(merged);
      const qs = params.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;
      router.replace(url, { scroll: false });
    },
    [pathname, router],
  );

  const debouncedSetSearch = useDebouncedCallback((value: string) => {
    updateUrl({ search: value, page: 1 });
  }, SEARCH_DEBOUNCE_MS);

  const setSearchInputAndDebounce = useCallback(
    (value: string) => {
      setSearchInput(value);
      debouncedSetSearch(value);
    },
    [debouncedSetSearch],
  );

  const setYear = useCallback(
    (year: string) => updateUrl({ year, page: 1 }),
    [updateUrl],
  );
  const setActor = useCallback(
    (actor: string) => updateUrl({ actor, page: 1 }),
    [updateUrl],
  );
  const setCategories = useCallback(
    (categories: string[]) => updateUrl({ categories, page: 1 }),
    [updateUrl],
  );
  const toggleCategory = useCallback(
    (category: string) => {
      const current = latestStateRef.current.categories;
      const next = current.includes(category)
        ? current.filter((c) => c !== category)
        : [...current, category];
      updateUrl({ categories: next, page: 1 });
    },
    [updateUrl],
  );
  const setSortBy = useCallback(
    (sortBy: SortBy) => updateUrl({ sortBy, page: 1 }),
    [updateUrl],
  );
  const setSortOrder = useCallback(
    (sortOrder: SortOrder) => updateUrl({ sortOrder, page: 1 }),
    [updateUrl],
  );
  const setPage = useCallback(
    (page: number) => updateUrl({ page }),
    [updateUrl],
  );

  const clearFilters = useCallback(() => {
    setSearchInput("");
    updateUrl({
      search: "",
      year: "",
      actor: "",
      categories: [],
      sortBy: "year",
      sortOrder: "desc",
      page: 1,
    });
  }, [updateUrl]);

  const hasActiveFilters =
    state.search !== "" ||
    state.year !== "" ||
    state.actor !== "" ||
    state.categories.length > 0 ||
    state.sortBy !== "year" ||
    state.sortOrder !== "desc";

  useEffect(() => {
    let cancelled = false;
    fetchJson<MovieFilterOptions>("/api/movies/filters")
      .then((data) => {
        if (!cancelled) setFilterOptions(data);
      })
      .catch(() => {
        if (!cancelled) {
          setFilterOptions({ years: [], categories: [], actors: [] });
        }
      })
      .finally(() => {
        if (!cancelled) setFilterOptionsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (state.search) params.set("search", state.search);
    if (state.year) params.set("year", state.year);
    if (state.actor) params.set("actor", state.actor);
    if (state.categories.length)
      params.set("categories", state.categories.join(","));
    params.set("sortBy", state.sortBy);
    params.set("sortOrder", state.sortOrder);
    params.set("page", String(state.page));
    params.set("pageSize", String(DEFAULT_PAGE_SIZE));

    const aborter = new AbortController();
    let cancelled = false;
    const loadingId = setTimeout(() => {
      if (!cancelled) {
        setMoviesLoading(true);
        setMoviesError(null);
      }
    }, 0);

    fetchJson<MoviesResponse>(
      `/api/movies?${params.toString()}`,
      aborter.signal,
    )
      .then((data) => {
        if (!cancelled) setMoviesResponse(data);
      })
      .catch((err) => {
        if (cancelled || err?.name === "AbortError") return;
        setMoviesError("Failed to load movies. Try again.");
      })
      .finally(() => {
        if (!cancelled) setMoviesLoading(false);
      });

    return () => {
      cancelled = true;
      aborter.abort();
      clearTimeout(loadingId);
    };
  }, [
    state.search,
    state.year,
    state.actor,
    state.categories,
    state.sortBy,
    state.sortOrder,
    state.page,
  ]);

  const value = useMemo<MoviesFilterContextValue>(
    () => ({
      state,
      searchInput,
      setSearchInput: setSearchInputAndDebounce,
      setYear,
      setActor,
      setCategories,
      toggleCategory,
      setSortBy,
      setSortOrder,
      setPage,
      clearFilters,
      hasActiveFilters,
      filterOptions,
      filterOptionsLoading,
      movies: moviesResponse?.data ?? [],
      total: moviesResponse?.total ?? 0,
      totalPages: moviesResponse?.totalPages ?? 1,
      page: moviesResponse?.page ?? 1,
      pageSize: moviesResponse?.pageSize ?? DEFAULT_PAGE_SIZE,
      moviesLoading,
      moviesError,
    }),
    [
      state,
      searchInput,
      setSearchInputAndDebounce,
      setYear,
      setActor,
      setCategories,
      toggleCategory,
      setSortBy,
      setSortOrder,
      setPage,
      clearFilters,
      hasActiveFilters,
      filterOptions,
      filterOptionsLoading,
      moviesResponse,
      moviesLoading,
      moviesError,
    ],
  );

  return (
    <MoviesFilterContext.Provider value={value}>
      {children}
    </MoviesFilterContext.Provider>
  );
}

export function useMoviesFilter(): MoviesFilterContextValue {
  const ctx = useContext(MoviesFilterContext);
  if (!ctx) {
    throw new Error("useMoviesFilter must be used within MoviesFilterProvider");
  }
  return ctx;
}
