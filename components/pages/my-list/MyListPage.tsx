"use client";

import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import PageTitle from "@/components/common/PageTitle/PageTitle";
import { useAuth } from "@/context/AuthContext";
import { useMyList } from "@/hooks/useMyList";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import type { Movie } from "@/types/movie";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import styles from "./MyListPage.module.css";

const MOVIES_PAGE_SIZE = 200;

const MyListPage = () => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { savedIds } = useMyList();
  const { getContinueWatching } = useWatchHistory();
  const [allMovies, setAllMovies] = useState<Movie[] | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    let isMounted = true;
    const load = async () => {
      try {
        const res = await fetch(`/api/movies?pageSize=${MOVIES_PAGE_SIZE}`);
        if (!res.ok) return;
        const json = await res.json();
        if (!isMounted) return;
        setAllMovies(json.data ?? []);
      } catch {
        setAllMovies([]);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/login?from=/my-list");
    }
  }, [isAuthenticated, isLoading, router]);

  const saved = useMemo(() => {
    if (!allMovies || savedIds.length === 0) return [];
    const byId = new Map(allMovies.map((m) => [m.id, m]));
    return savedIds
      .map((id) => byId.get(id))
      .filter((m): m is Movie => m != null);
  }, [allMovies, savedIds]);

  if (isLoading || !isAuthenticated) {
    return (
      <main className={styles.page} aria-label="My list page">
        <div className={styles.loaderWrap}>
          <Loader2 className={styles.loader} aria-hidden />
          <span className="sr-only">Loading</span>
        </div>
      </main>
    );
  }

  if (allMovies === null) {
    return (
      <main className={styles.page} aria-label="My list page">
        <div className={styles.loaderWrap}>
          <Loader2 className={styles.loader} aria-hidden />
          <span className="sr-only">Loading</span>
        </div>
      </main>
    );
  }

  const continueWatching = getContinueWatching();
  const isEmpty = saved.length === 0 && continueWatching.length === 0;

  return (
    <main className={styles.page} aria-label="My list page">
      <PageTitle>My List</PageTitle>
      <PageSubtitle>
        {isEmpty
          ? "Watch or save movies to your list by pressing the heart icon on any movie."
          : "Your saved titles and where you left off."}
      </PageSubtitle>
      {continueWatching.length > 0 && (
        <section className={styles.section} aria-label="Continue watching">
          <HorizontalCarousel
            type="continue-watching"
            slides={continueWatching}
          />
        </section>
      )}
      {saved.length > 0 && (
        <section className={styles.section} aria-label="Saved">
          <HorizontalCarousel type="saved" slides={saved} />
        </section>
      )}
    </main>
  );
};

export default MyListPage;
