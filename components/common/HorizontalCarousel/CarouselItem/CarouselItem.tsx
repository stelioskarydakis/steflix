"use client";

import { Progress } from "@/components/ui/progress";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import type { Movie } from "@/types/movie";
import Image from "next/image";
import styles from "./CarouselItem.module.css";

type CarouselItemProps = {
  movie: Movie;
  showProgressBar?: boolean;
};

const CarouselItem = ({
  movie,
  showProgressBar = false,
}: CarouselItemProps) => {
  const { getProgress } = useWatchHistory();
  const progress = showProgressBar ? getProgress(movie.id) : 0;

  return (
    <article className={styles.root}>
      <Image
        src={movie.thumbnail}
        alt={movie.title}
        fill
        sizes="(max-width: 768px) 70vw, 25vw"
        className={styles.image}
      />
      {showProgressBar && progress > 0 && (
        <div className={styles.progressBar}>
          <Progress
            value={progress}
            aria-label={`Watch progress: ${progress}%`}
          />
        </div>
      )}
      <div className={styles.title}>{movie.title}</div>
    </article>
  );
};

export default CarouselItem;
