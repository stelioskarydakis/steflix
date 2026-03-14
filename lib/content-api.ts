import { mockAllMovies } from "@/data/mock-content";
import { getSavedMovies } from "@/lib/storage/my-list";
import type { Movie } from "@/types/movie";

export type ContentItem = Movie;

export type UserLibraryContent = {
  categories: {
    saved: ContentItem[];
  };
};

export type HomepageCategories = {
  trending: ContentItem[];
  sciFi: ContentItem[];
  featured: ContentItem[];
  continueWatching: ContentItem[];
};

export type HomepageContent = {
  categories: HomepageCategories;
};

const NETWORK_DELAY_MS = 800;

const CONTINUE_WATCHING_FAKE_COUNT = 6;

export async function getHomepageContent(): Promise<HomepageContent> {
  const trending = mockAllMovies.slice(0, 8);

  const sciFi = mockAllMovies.filter((movie) => movie.genre.includes("Sci-Fi"));

  const featuredMovie =
    mockAllMovies.find((movie) => movie.title === "Dune") ?? trending[0];

  const featured = featuredMovie ? [featuredMovie] : [];

  const continueWatching = mockAllMovies.slice(
    2,
    2 + CONTINUE_WATCHING_FAKE_COUNT,
  );

  await new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS));

  return {
    categories: {
      trending,
      sciFi,
      featured,
      continueWatching,
    },
  };
}

export async function getMovieById(id: number): Promise<Movie | null> {
  const movie = mockAllMovies.find((m) => m.id === id) ?? null;
  return movie;
}

export function getUserLibraryContent(userId: string): UserLibraryContent {
  const saved = getSavedMovies(userId, mockAllMovies);
  return {
    categories: {
      saved: [...saved],
    },
  };
}

export type FakeMyListContent = {
  categories: {
    saved: ContentItem[];
    continueWatching: ContentItem[];
  };
};

const MY_LIST_FAKE_SAVED_COUNT = 5;
const MY_LIST_FAKE_CONTINUE_COUNT = 4;

export async function getFakeMyListContent(): Promise<FakeMyListContent> {
  await new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS));
  return {
    categories: {
      saved: mockAllMovies.slice(0, MY_LIST_FAKE_SAVED_COUNT),
      continueWatching: mockAllMovies.slice(4, 4 + MY_LIST_FAKE_CONTINUE_COUNT),
    },
  };
}
