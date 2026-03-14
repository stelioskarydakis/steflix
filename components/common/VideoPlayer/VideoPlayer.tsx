"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import styles from "./VideoPlayer.module.css";

export type VideoPlayerOptions = {
  src: string;
  type?: string;
  autoplay?: boolean;
  controls?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  fluid?: boolean;
};

type VideoPlayerProps = {
  options: VideoPlayerOptions;
  className?: string;
  onReady?: (player: ReturnType<typeof videojs>) => void;
  onCanPlay?: () => void;
  onBeforeDispose?: (player: ReturnType<typeof videojs>) => void;
};

const VideoPlayer = ({
  options,
  className,
  onReady,
  onCanPlay,
  onBeforeDispose,
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<ReturnType<typeof videojs> | null>(null);
  const onBeforeDisposeRef = useRef(onBeforeDispose);

  useEffect(() => {
    onBeforeDisposeRef.current = onBeforeDispose;
  }, [onBeforeDispose]);

  const sourceType =
    options.type ??
    (options.src.includes(".m3u8") ? "application/x-mpegURL" : "video/mp4");

  useEffect(() => {
    if (!videoRef.current || !options.src) return;

    if (!playerRef.current) {
      const videoElement = document.createElement("video-js");
      if (options.controls !== false) {
        videoElement.classList.add("vjs-big-play-centered");
      }
      videoRef.current.appendChild(videoElement);

      const player = (playerRef.current = videojs(
        videoElement,
        {
          autoplay: options.autoplay ?? false,
          controls: options.controls ?? true,
          muted: options.muted ?? false,
          loop: options.loop ?? false,
          playsinline: options.playsInline ?? true,
          fluid: options.fluid ?? false,
          sources: [
            {
              src: options.src,
              type: sourceType,
            },
          ],
          controlBar: {
            children: [
              "playToggle",
              "volumePanel",
              "currentTimeDisplay",
              "timeDivider",
              "durationDisplay",
              "progressControl",
              "remainingTimeDisplay",
              "fullscreenToggle",
            ],
          },
        },
        () => {
          onReady?.(player);
          if (onCanPlay) {
            player.one("canplay", onCanPlay);
          }
        },
      ));
    } else {
      const player = playerRef.current;
      player.src({ src: options.src, type: sourceType });
      if (onCanPlay) {
        player.one("canplay", onCanPlay);
      }
    }
  }, [options.src, sourceType]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const player = playerRef.current;
    return () => {
      if (player && !player.isDisposed()) {
        onBeforeDisposeRef.current?.(player);
        player.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  return (
    <div data-vjs-player className={cn(styles.wrapper, className)}>
      <div ref={videoRef} />
    </div>
  );
};

export default VideoPlayer;
