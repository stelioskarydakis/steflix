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
import { syncSessionCookie } from "@/lib/auth";
import { useToast } from "@/context/ToastContext";
import { useMyList } from "@/hooks/useMyList";
import { Heart, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import type videojs from "video.js";
import { cn } from "@/lib/utils";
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
  const [isPaused, setIsPaused] = useState(true);
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);
  const { isAuthenticated } = useAuth();
  const { showSuccessToast } = useToast();
  const { isSaved, toggle } = useMyList();
  const router = useRouter();
  const saved = isSaved(movie.id);

  const onPlayerReady = useCallback((player: ReturnType<typeof videojs>) => {
    playerRef.current = player;
    setIsPaused(!player.paused());
    player.on("play", () => setIsPaused(false));
    player.on("pause", () => setIsPaused(true));
    player.on("ended", () => setIsPaused(true));
  }, []);

  const togglePlayPause = useCallback(() => {
    const player = playerRef.current;
    if (!player || player.isDisposed?.()) return;
    if (player.paused()) {
      player.play()?.catch(() => {});
    } else {
      player.pause();
    }
  }, []);

  const watchNow = useCallback(() => {
    const playerUrl = `/player?id=${movie.id}`;
    if (isAuthenticated) {
      syncSessionCookie();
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
              <div
                className={cn(
                  styles.trailerVideoWrap,
                  isPaused && styles.trailerVideoWrapPaused
                )}
              >
                <div className={styles.trailerPlayPauseOverlay} aria-hidden />
                <button
                  type="button"
                  className={styles.trailerPlayPauseButton}
                  onClick={togglePlayPause}
                  aria-label={isPaused ? "Play" : "Pause"}
                >
                  {isPaused ? (
                    <Play className={styles.trailerPlayPauseIcon} aria-hidden />
                  ) : (
                    <Pause
                      className={styles.trailerPlayPauseIcon}
                      aria-hidden
                    />
                  )}
                </button>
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
                  onReady={onPlayerReady}
                />
              </div>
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
                className={cn(styles.heartButton, saved && styles.heartButtonActive)}
                onClick={() => {
                  const wasSaved = saved;
                  toggle(movie.id);
                  if (wasSaved) {
                    showSuccessToast("Removed from your list");
                  } else {
                    showSuccessToast("Added to your list");
                  }
                }}
                aria-label={saved ? `Remove ${movie.title} from My List` : `Add ${movie.title} to My List`}
              >
                <Heart
                  className={styles.heartIcon}
                  aria-hidden
                  fill={saved ? "currentColor" : "none"}
                />
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewMovie;
