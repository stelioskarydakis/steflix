"use client";

import PageTitle from "@/components/common/PageTitle/PageTitle";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import { mockAllMovies } from "@/data/mock-content";
import { useMemo } from "react";
import styles from "./MyListPage.module.css";

const SAVED_COUNT = 7;
const CONTINUE_WATCHING_COUNT = 3;

const MyListPage = () => {
  const savedMovies = useMemo(
    () => mockAllMovies.slice(0, SAVED_COUNT),
    []
  );
  const continueWatchingMovies = useMemo(
    () => mockAllMovies.slice(SAVED_COUNT, SAVED_COUNT + CONTINUE_WATCHING_COUNT),
    []
  );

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
