"use client";

import { useAuth } from "@/context/AuthContext";
import {
  getSavedMovieIds,
  toggleSavedMovie as toggleSavedMovieStorage,
} from "@/lib/storage/my-list";
import { useCallback, useMemo, useState } from "react";

export type UseMyListReturn = {
  savedIds: number[];
  isSaved: (movieId: number) => boolean;
  toggle: (movieId: number) => void;
};

export function useMyList(): UseMyListReturn {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [revision, setRevision] = useState(0);

  const savedIds = useMemo(
    () =>
      userId && typeof window !== "undefined" ? getSavedMovieIds(userId) : [],
    [userId, revision],
  );

  const isSaved = useCallback(
    (movieId: number) => savedIds.includes(movieId),
    [savedIds],
  );

  const toggle = useCallback(
    (movieId: number) => {
      if (!userId) return;
      toggleSavedMovieStorage(userId, movieId);
      setRevision((r) => r + 1);
    },
    [userId],
  );

  return { savedIds, isSaved, toggle };
}
