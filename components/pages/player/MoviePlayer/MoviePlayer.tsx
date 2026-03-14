"use client";

import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import { useCallback, useRef } from "react";
import type videojs from "video.js";
import styles from "./MoviePlayer.module.css";

export type MoviePlayerData = {
  id: number;
  title: string;
  video_url: string;
  duration: number;
};

type MoviePlayerProps = {
  movie: MoviePlayerData;
};

function getProgressPercent(
  currentTime: number,
  durationSeconds: number,
): number {
  if (!durationSeconds || durationSeconds <= 0) return 0;
  const percent = (currentTime / durationSeconds) * 100;
  return Math.min(100, Math.max(0, Math.round(percent)));
}

const MoviePlayer = ({ movie }: MoviePlayerProps) => {
  const { updateProgress } = useWatchHistory();
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);

  const saveProgress = useCallback(() => {
    const player = playerRef.current;
    if (!player || player.isDisposed?.()) return;
    const current = player.currentTime() ?? 0;
    const dur = player.duration() ?? movie.duration;
    if (!dur || dur <= 0) return;
    const percent = getProgressPercent(current, dur);
    updateProgress(movie.id, percent);
  }, [movie.id, movie.duration, updateProgress]);

  const onReady = useCallback(
    (player: ReturnType<typeof videojs>) => {
      playerRef.current = player;
      player.on("pause", saveProgress);
      player.on("ended", () => updateProgress(movie.id, 100));
    },
    [saveProgress, movie.id, updateProgress],
  );

  const onBeforeDispose = useCallback(() => {
    saveProgress();
  }, [saveProgress]);

  return (
    <div className={styles.wrapper} aria-label={`${movie.title} video player`}>
      <VideoPlayer
        options={{
          src: movie.video_url,
          autoplay: true,
          controls: true,
          muted: false,
          loop: false,
          playsInline: true,
          fluid: true,
        }}
        className={styles.video}
        onReady={onReady}
        onBeforeDispose={onBeforeDispose}
      />
    </div>
  );
};

export default MoviePlayer;
