"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PageTitle from "@/components/common/PageTitle/PageTitle";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import { useAuth } from "@/context/AuthContext";
import { mockAllMovies } from "@/data/mock-content";
import { Loader2 } from "lucide-react";
import { useMemo } from "react";
import styles from "./MyListPage.module.css";

const SAVED_COUNT = 7;
const CONTINUE_WATCHING_COUNT = 3;

const MyListPage = () => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const savedMovies = useMemo(
    () => mockAllMovies.slice(0, SAVED_COUNT),
    []
  );
  const continueWatchingMovies = useMemo(
    () => mockAllMovies.slice(SAVED_COUNT, SAVED_COUNT + CONTINUE_WATCHING_COUNT),
    []
  );

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/login?from=/my-list");
    }
  }, [isAuthenticated, isLoading, router]);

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

  return (
    <main className={styles.page} aria-label="My list page">
      <PageTitle>My List</PageTitle>
      <PageSubtitle>
        Your saved titles and where you left off.
      </PageSubtitle>
      <section
        className={styles.section}
        aria-label="Continue watching"
      >
        <HorizontalCarousel
          type="continue-watching"
          slides={continueWatchingMovies}
        />
      </section>
      <section className={styles.section} aria-label="Saved">
        <HorizontalCarousel type="saved" slides={savedMovies} />
      </section>
    </main>
  );
};

export default MyListPage;
