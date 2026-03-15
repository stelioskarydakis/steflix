"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  getSavedMovieIds,
  toggleSavedMovie as toggleSavedMovieStorage,
} from "@/lib/storage/my-list";

export type MyListContextValue = {
  savedIds: number[];
  isSaved: (movieId: number) => boolean;
  toggle: (movieId: number) => void;
};

const MyListContext = createContext<MyListContextValue | null>(null);

export function MyListProvider({ children }: { children: ReactNode }) {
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

  const value = useMemo<MyListContextValue>(
    () => ({ savedIds, isSaved, toggle }),
    [savedIds, isSaved, toggle],
  );

  return (
    <MyListContext.Provider value={value}>{children}</MyListContext.Provider>
  );
}

export function useMyListContext(): MyListContextValue {
  const ctx = useContext(MyListContext);
  if (!ctx) {
    throw new Error("useMyListContext must be used within a MyListProvider");
  }
  return ctx;
}
