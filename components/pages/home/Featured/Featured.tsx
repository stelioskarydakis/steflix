"use client";

import PreviewMovie from "@/components/common/PreviewMovie/PreviewMovie";
import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";
import { Info, Play } from "lucide-react";
import { syncSessionCookie } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Featured.module.css";
import { useFeaturedVideo } from "./useFeaturedVideo";

type FeaturedProps = {
  movie: Movie;
};

const Featured = ({ movie }: FeaturedProps) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const {
    sectionRef,
    videoReady,
    showPoster,
    onVideoReady,
    onVideoCanPlay,
    pauseVideo,
  } = useFeaturedVideo(previewOpen);

  return (
    <>
      <section
        ref={sectionRef}
        className={styles.section}
        aria-label={`Featured: ${movie.title}`}
      >
        <Image
          src={movie.thumbnail}
          alt={movie.title}
          fill
          className={cn(
            styles.backgroundImage,
            videoReady && !showPoster && styles.hidden,
          )}
          sizes="100vw"
          priority
        />
        <div
          className={cn(
            styles.backgroundVideo,
            videoReady && styles.visible,
            showPoster && styles.videoHidden,
          )}
          aria-hidden
        >
          <VideoPlayer
            options={{
              src: movie.video_url,
              type: movie.video_url.includes(".m3u8")
                ? "application/x-mpegURL"
                : "video/mp4",
              autoplay: true,
              controls: false,
              muted: true,
              loop: false,
              playsInline: true,
            }}
            className={styles.backgroundVideoPlayer}
            onReady={onVideoReady}
            onCanPlay={onVideoCanPlay}
          />
        </div>
        <div className={styles.overlay} aria-hidden />
        <div className={styles.content}>
          <h1 className={styles.pageTitle}>Steflix</h1>
          <h2 className={styles.title}>{movie.title}</h2>
          <p className={styles.description}>{movie.description}</p>
          <div className={styles.actions}>
            <Link
              href={`/player?id=${movie.id}`}
              className={styles.playButton}
              aria-label="Play"
              onClick={() => {
                pauseVideo();
                syncSessionCookie();
              }}
            >
              <Play aria-hidden />
              Play
            </Link>
            <button
              type="button"
              className={styles.moreInfoButton}
              onClick={() => {
                pauseVideo();
                setPreviewOpen(true);
              }}
              aria-label="More info"
            >
              <Info aria-hidden />
              More Info
            </button>
          </div>
        </div>
      </section>

      <PreviewMovie
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        movie={{ ...movie, tags: movie.genre }}
      />
    </>
  );
};

export default Featured;
