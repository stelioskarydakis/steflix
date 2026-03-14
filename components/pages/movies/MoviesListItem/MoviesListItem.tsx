"use client";

import type { PreviewMovieData } from "@/components/common/PreviewMovie/PreviewMovie";
import type { Movie } from "@/types/movie";
import Image from "next/image";
import styles from "./MoviesListItem.module.css";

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
  tags: movie.genre,
});

const MoviesListItem = ({ movie, onClick }: MoviesListItemProps) => {
  const handleCardClick = () => onClick(movieToPreviewData(movie));

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={styles.root}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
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
    </div>
  );
};

export default MoviesListItem;
