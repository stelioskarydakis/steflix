"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type videojs from "video.js";

export function useFeaturedVideo(previewOpen: boolean) {
  const [videoReady, setVideoReady] = useState(false);
  const [showPoster, setShowPoster] = useState(true);
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const onVideoReady = useCallback((player: ReturnType<typeof videojs>) => {
    playerRef.current = player;
    player.on("play", () => setShowPoster(false));
    player.on("pause", () => setShowPoster(true));
    player.on("ended", () => setShowPoster(true));
  }, []);

  const onVideoCanPlay = useCallback(() => {
    setVideoReady(true);
  }, []);

  const pauseVideo = useCallback(() => {
    playerRef.current?.pause?.();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const player = playerRef.current;
        if (!entry || !player || player.isDisposed?.()) return;
        const ratio = entry.intersectionRatio;
        if (ratio >= 0.5) {
          if (!previewOpen) player?.play?.()?.catch(() => {});
        } else {
          player?.pause?.();
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [previewOpen]);

  useEffect(() => {
    if (previewOpen) {
      playerRef.current?.pause?.();
    }
  }, [previewOpen]);

  return {
    sectionRef,
    videoReady,
    showPoster,
    onVideoReady,
    onVideoCanPlay,
    pauseVideo,
  };
}
