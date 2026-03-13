import { mockAllMovies } from "./mock-content"

export const filterYears = Array.from(
  new Set(mockAllMovies.map((movie) => movie.year))
).sort((a, b) => b - a)

export const filterActors = Array.from(
  new Set(mockAllMovies.flatMap((movie) => movie.cast))
).sort((a, b) => a.localeCompare(b))

export const filterCategories = Array.from(
  new Set(mockAllMovies.flatMap((movie) => movie.genre))
).sort((a, b) => a.localeCompare(b))

export type SortOrder = "asc" | "desc"

