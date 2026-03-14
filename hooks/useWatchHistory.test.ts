import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useWatchHistory } from "./useWatchHistory";
import type { Movie } from "@/types/movie";

const mockMovie: Movie = {
  id: 1,
  title: "Dune",
  year: 2021,
  genre: ["Sci-Fi"],
  rating: 8,
  thumbnail: "https://example.com/1.jpg",
  video_url: "https://example.com/1.m3u8",
  duration: 120,
  description: "Desc",
  cast: [],
  watchProgress: 0,
};

const mockGetMovieProgress = vi.fn();
const mockUpdateMovieProgress = vi.fn();
const mockGetContinueWatching = vi.fn();

vi.mock("@/context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/lib/storage/watch-history", () => ({
  getMovieProgress: (...args: unknown[]) => mockGetMovieProgress(...args),
  updateMovieProgress: (...args: unknown[]) => mockUpdateMovieProgress(...args),
  getContinueWatching: (...args: unknown[]) => mockGetContinueWatching(...args),
}));

describe("useWatchHistory", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("when user is not authenticated", () => {
    beforeEach(async () => {
      const { useAuth } = await import("@/context/AuthContext");
      vi.mocked(useAuth).mockReturnValue({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        session: null,
        signup: vi.fn(),
        loginWithEmailPassword: vi.fn(),
        login: vi.fn(),
        logout: vi.fn(),
      });
    });

    it("getProgress returns 0 for any movie", () => {
      const { result } = renderHook(() => useWatchHistory());

      expect(result.current.getProgress(1)).toBe(0);
      expect(result.current.getProgress(999)).toBe(0);
      expect(mockGetMovieProgress).not.toHaveBeenCalled();
    });

    it("getContinueWatching returns empty array", () => {
      const { result } = renderHook(() => useWatchHistory());

      expect(result.current.getContinueWatching()).toEqual([]);
      expect(mockGetContinueWatching).not.toHaveBeenCalled();
    });

    it("updateProgress does not call storage", () => {
      const { result } = renderHook(() => useWatchHistory());

      act(() => {
        result.current.updateProgress(1, 50);
      });

      expect(mockUpdateMovieProgress).not.toHaveBeenCalled();
    });
  });

  describe("when user is authenticated", () => {
    beforeEach(async () => {
      const { useAuth } = await import("@/context/AuthContext");
      vi.mocked(useAuth).mockReturnValue({
        user: { id: "user-1", name: "Test", email: "test@test.com" },
        isAuthenticated: true,
        isLoading: false,
        session: null,
        signup: vi.fn(),
        loginWithEmailPassword: vi.fn(),
        login: vi.fn(),
        logout: vi.fn(),
      });
    });

    it("getProgress returns stored value from storage", () => {
      mockGetMovieProgress.mockReturnValue(65);

      const { result } = renderHook(() => useWatchHistory());

      expect(result.current.getProgress(42)).toBe(65);
      expect(mockGetMovieProgress).toHaveBeenCalledWith("user-1", 42);
    });

    it("getContinueWatching returns list from storage", () => {
      mockGetContinueWatching.mockReturnValue([mockMovie]);

      const { result } = renderHook(() => useWatchHistory());

      expect(result.current.getContinueWatching()).toEqual([mockMovie]);
      expect(mockGetContinueWatching).toHaveBeenCalledWith("user-1");
    });

    it("updateProgress calls storage with userId, movieId and percent", () => {
      const { result } = renderHook(() => useWatchHistory());

      act(() => {
        result.current.updateProgress(10, 33);
      });

      expect(mockUpdateMovieProgress).toHaveBeenCalledWith("user-1", 10, 33);
    });
  });
});
