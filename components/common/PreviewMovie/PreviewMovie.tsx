"use client";

import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Play } from "lucide-react";
import Image from "next/image";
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
};

type PreviewMovieProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie: PreviewMovieData;
};

const PreviewMovie = ({ open, onOpenChange, movie }: PreviewMovieProps) => {
  const [trailerPlaying, setTrailerPlaying] = useState(false);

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
          <DialogTitle className={styles.title}>{movie.title}</DialogTitle>
        </DialogHeader>
        <div className={styles.body}>
          <div className={styles.thumbnailOrVideo}>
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

          <div className={styles.meta}>
            <p>{movie.year}</p>
            <p className={styles.rating}>Rating: {movie.rating}</p>
          </div>
          <p id="preview-movie-description" className={styles.description}>
            {movie.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewMovie;
