"use client";

import { Badge } from "@/components/ui/badge";
import styles from "./MovieMetadata.module.css";

export type MovieMetadataData = {
  year: number;
  rating: number;
  tags?: string[];
  cast?: string[];
};

type MovieMetadataProps = {
  movie: MovieMetadataData;
};

const MovieMetadata = ({ movie }: MovieMetadataProps) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.yearRating}>
        <span>Year: {movie.year}</span>
        <span>Rating: {movie.rating}</span>
      </div>
      {(movie.tags?.length ?? 0) > 0 && (
        <div className={styles.tags}>
          {(movie.tags ?? []).map((tag) => (
            <Badge key={tag} variant="outline" className={styles.pill}>
              {tag}
            </Badge>
          ))}
        </div>
      )}
      {(movie.cast?.length ?? 0) > 0 && (
        <div className={styles.cast}>
          <span className={styles.castLabel}>Cast: </span>
          <span className={styles.castList}>
            {(movie.cast ?? []).join(", ")}
          </span>
        </div>
      )}
    </div>
  );
};

export default MovieMetadata;
