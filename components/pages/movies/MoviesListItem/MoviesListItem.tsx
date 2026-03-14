"use client";

import type { PreviewMovieData } from "@/components/common/PreviewMovie/PreviewMovie";
import type { Movie } from "@/types/movie";
import { useAuth } from "@/context/AuthContext";
import { useMyList } from "@/hooks/useMyList";
import { Heart } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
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
  const { isAuthenticated } = useAuth();
  const { isSaved, toggle } = useMyList();
  const saved = isSaved(movie.id);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(movie.id);
  };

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
      {isAuthenticated && (
        <button
          type="button"
          className={cn(styles.heartButton, saved && styles.heartButtonActive)}
          onClick={handleHeartClick}
          aria-label={saved ? `Remove ${movie.title} from My List` : `Add ${movie.title} to My List`}
        >
          <Heart
            className={styles.heartIcon}
            aria-hidden
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      )}
      <span className={styles.title} aria-hidden="true">
        {movie.title}
      </span>
    </button>
  );
};

export default MoviesListItem;
