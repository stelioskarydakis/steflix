"use client";

import { useMyListContext } from "@/context/MyListContext";

export type UseMyListReturn = {
  savedIds: number[];
  isSaved: (movieId: number) => boolean;
  toggle: (movieId: number) => void;
};

export function useMyList(): UseMyListReturn {
  return useMyListContext();
}
