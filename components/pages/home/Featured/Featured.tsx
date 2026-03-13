"use client";

import PreviewMovie from "@/components/common/PreviewMovie/PreviewMovie";
import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import { useAuth } from "@/context/AuthContext";
import { mockAllMovies } from "@/data/mock-content";
import { cn } from "@/lib/utils";
import { Heart, Info, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Featured.module.css";
import { useFeaturedVideo } from "./useFeaturedVideo";

const featuredMovie = mockAllMovies[0];

const Featured = () => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const { isAuthenticated } = useAuth();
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
        aria-label={`Featured: ${featuredMovie.title}`}
      >
        <Image
          src={featuredMovie.thumbnail}
          alt={featuredMovie.title}
          fill
          className={cn(
            styles.backgroundImage,
            videoReady && !showPoster && styles.hidden
          )}
          sizes="100vw"
          priority
        />
        <div
          className={cn(
            styles.backgroundVideo,
            videoReady && styles.visible,
            showPoster && styles.videoHidden
          )}
          aria-hidden
        >
          <VideoPlayer
            options={{
              src: featuredMovie.video_url,
              type: featuredMovie.video_url.includes(".m3u8")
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
          <h2 className={styles.title}>{featuredMovie.title}</h2>
          <p className={styles.description}>{featuredMovie.description}</p>
          <div className={styles.actions}>
            <Link
              href={`/player?id=${featuredMovie.id}`}
              className={styles.playButton}
              aria-label="Play"
              onClick={pauseVideo}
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
            {isAuthenticated && (
              <span className={styles.heart} aria-hidden>
                <Heart />
              </span>
            )}
          </div>
        </div>
      </section>

      <PreviewMovie
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        movie={{ ...featuredMovie, tags: featuredMovie.genre }}
      />
    </>
  );
};

export default Featured;
