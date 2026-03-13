"use client";

import Image from "next/image";
import type { mockAllMovies } from "@/data/mock-content";
import type { PreviewMovieData } from "@/components/common/PreviewMovie/PreviewMovie";
import styles from "./MoviesListItem.module.css";

type Movie = (typeof mockAllMovies)[number];

type MoviesListItemProps = {
  movie: Movie;
  onClick: (movie: PreviewMovieData) => void;
};

const movieToPreviewData = (movie: Movie): PreviewMovieData => ({
  id: movie.id,
  title: movie.title,
  year: movie.year,
  rating: movie.rating,
  thumbnail: movie.thumbnail,
  video_url: movie.video_url,
  description: movie.description,
});

const MoviesListItem = ({ movie, onClick }: MoviesListItemProps) => {
  return (
    <button
      type="button"
      className={styles.root}
      onClick={() => onClick(movieToPreviewData(movie))}
      aria-label={`Open preview for ${movie.title}`}
    >
      <Image
        src={movie.thumbnail}
        alt={movie.title}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className={styles.image}
      />
      <span className={styles.title} aria-hidden="true">
        {movie.title}
      </span>
    </button>
  );
};

export default MoviesListItem;
