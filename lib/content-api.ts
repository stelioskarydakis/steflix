import { mockAllMovies } from "@/data/mock-content";
import type { Movie } from "@/types/movie";

export type ContentItem = Movie;

export type HomepageCategories = {
  trending: ContentItem[];
  sciFi: ContentItem[];
  featured: ContentItem[];
};

export type HomepageContent = {
  categories: HomepageCategories;
};

const NETWORK_DELAY_MS = 800;

export async function getHomepageContent(): Promise<HomepageContent> {
  const trending = mockAllMovies.slice(0, 8);

  const sciFi = mockAllMovies.filter((movie) => movie.genre.includes("Sci-Fi"));

  const featuredMovie =
    mockAllMovies.find((movie) => movie.title === "Dune") ?? trending[0];

  const featured = featuredMovie ? [featuredMovie] : [];

  await new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS));

  return {
    categories: {
      trending,
      sciFi,
      featured,
    },
  };
}

export async function getMovieById(id: number): Promise<Movie | null> {
  const movie = mockAllMovies.find((m) => m.id === id) ?? null;
  return movie;
}
