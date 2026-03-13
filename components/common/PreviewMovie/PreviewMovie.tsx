"use client";

import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { Heart, Play } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import styles from "./PreviewMovie.module.css";

export type PreviewMovieData = {
  id: number;
  title: string;
  year: number;
  rating: number;
  thumbnail: string;
  video_url: string;
  description: string;
  tags?: string[];
};

type PreviewMovieProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie: PreviewMovieData;
};

const PreviewMovie = ({ open, onOpenChange, movie }: PreviewMovieProps) => {
  const [trailerPlaying, setTrailerPlaying] = useState(false);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const watchNow = useCallback(() => {
    const playerUrl = `/player?id=${movie.id}`;
    if (isAuthenticated) {
      router.push(playerUrl);
    } else {
      router.push(`/login?from=${encodeURIComponent(playerUrl)}`);
    }
    onOpenChange(false);
  }, [isAuthenticated, movie.id, router, onOpenChange]);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next) {
        setTrailerPlaying(false);
      }
      onOpenChange(next);
    },
    [onOpenChange],
  );

  const playTrailer = useCallback(() => {
    setTrailerPlaying(true);
  }, []);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={styles.dialog}
        showCloseButton={true}
        aria-describedby="preview-movie-description"
      >
        <DialogHeader className={styles.header}>
          <DialogTitle className={styles.title}>Information</DialogTitle>
        </DialogHeader>
        <div className={styles.body}>
          <div className={styles.thumbnailOrVideo}>
            <span className={styles.trailerBadge}>Trailer</span>
            {!trailerPlaying ? (
              <button
                type="button"
                className={styles.thumbnailButton}
                onClick={playTrailer}
                aria-label="Play trailer"
              >
                <Image
                  src={movie.thumbnail}
                  alt=""
                  fill
                  className={styles.thumbnailImage}
                  sizes="(max-width: 640px) 100vw, 400px"
                />
                <span className={styles.playOverlay}>
                  <Play aria-hidden />
                </span>
              </button>
            ) : (
              <VideoPlayer
                options={{
                  src: movie.video_url,
                  type: movie.video_url.includes(".m3u8")
                    ? "application/x-mpegURL"
                    : "video/mp4",
                  autoplay: true,
                  controls: true,
                  muted: false,
                  loop: false,
                  playsInline: true,
                  fluid: true,
                }}
                className={styles.trailerVideo}
              />
            )}
          </div>

          <h3 className={styles.movieTitle}>{movie.title}</h3>
          <p id="preview-movie-description" className={styles.description}>
            {movie.description}
          </p>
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
          <div className={styles.watchRow}>
            <button
              type="button"
              className={styles.watchNowButton}
              onClick={watchNow}
            >
              Watch it now
            </button>
            {isAuthenticated && (
              <button
                type="button"
                className={styles.heartButton}
                aria-label="Add to list"
              >
                <Heart aria-hidden />
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewMovie;
