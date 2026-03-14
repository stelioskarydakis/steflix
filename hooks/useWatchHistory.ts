"use client";

import { useAuth } from "@/context/AuthContext";
import {
  getContinueWatching as getContinueWatchingStorage,
  getMovieProgress as getMovieProgressStorage,
  updateMovieProgress as updateMovieProgressStorage,
} from "@/lib/storage/watch-history";
import type { Movie } from "@/types/movie";
import { useCallback, useState } from "react";

export type UseWatchHistoryReturn = {
  getProgress: (movieId: number) => number;
  updateProgress: (movieId: number, percent: number) => void;
  getContinueWatching: () => Movie[];
};

export function useWatchHistory(): UseWatchHistoryReturn {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [revision, setRevision] = useState(0);

  const getProgress = useCallback(
    (movieId: number) => {
      if (!userId || typeof window === "undefined") return 0;
      return getMovieProgressStorage(userId, movieId);
    },
    [userId],
  );

  const updateProgress = useCallback(
    (movieId: number, percent: number) => {
      if (!userId) return;
      updateMovieProgressStorage(userId, movieId, percent);
      setRevision((r) => r + 1);
    },
    [userId],
  );

  const getContinueWatching = useCallback(() => {
    if (!userId || typeof window === "undefined") return [];
    return getContinueWatchingStorage(userId);
  }, [userId]);

  return {
    getProgress,
    updateProgress,
    getContinueWatching,
  };
}
