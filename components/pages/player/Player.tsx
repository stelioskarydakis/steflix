"use client";

import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import PageTitle from "@/components/common/PageTitle/PageTitle";
import MovieMetadata from "@/components/pages/player/MovieMetadata/MovieMetadata";
import MoviePlayer from "./MoviePlayer/MoviePlayer";
import { useAuth } from "@/context/AuthContext";
import { mockAllMovies } from "@/data/mock-content";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import styles from "./Player.module.css";

const Player = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading } = useAuth();
  const idParam = searchParams.get("id");
  const id = idParam ? parseInt(idParam, 10) : null;
  const movie = id != null ? mockAllMovies.find((m) => m.id === id) : null;

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      const from = `/player${idParam ? `?id=${idParam}` : ""}`;
      router.replace(`/login?from=${encodeURIComponent(from)}`);
    }
  }, [isAuthenticated, isLoading, router, idParam]);

  if (isLoading || !isAuthenticated) {
    return (
      <main className={styles.page} aria-label="Player page">
        <div className={styles.loaderWrap}>
          <Loader2 className={styles.loader} aria-hidden />
          <span className="sr-only">Loading</span>
        </div>
      </main>
    );
  }

  if (!movie) {
    return (
      <main className={styles.page} aria-label="Player page">
        <div className={styles.titleBlock}>
          <PageTitle>Movie not found</PageTitle>
          <PageSubtitle>
            The movie you are looking for does not exist.
          </PageSubtitle>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page} aria-label="Player page">
      <div className={styles.titleBlock}>
        <PageTitle>{movie.title}</PageTitle>
        <PageSubtitle>{movie.description}</PageSubtitle>
      </div>
      <section className={styles.section} aria-label="Video player">
        <MoviePlayer
          movie={{
            id: movie.id,
            title: movie.title,
            video_url: movie.video_url,
            duration: movie.duration,
          }}
        />
      </section>
      <section className={styles.section} aria-label="Movie information">
        <MovieMetadata
          movie={{
            year: movie.year,
            rating: movie.rating,
            tags: movie.genre,
            cast: movie.cast,
          }}
        />
      </section>
    </main>
  );
};

export default Player;
