"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageTitle from "@/components/common/PageTitle/PageTitle";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import type { FakeMyListContent } from "@/lib/content-api";
import { useAuth } from "@/context/AuthContext";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import { Loader2 } from "lucide-react";
import styles from "./MyListPage.module.css";

const MyListPage = () => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { getContinueWatching } = useWatchHistory();
  const [data, setData] = useState<FakeMyListContent | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    let isMounted = true;
    const load = async () => {
      try {
        const res = await fetch("/api/my-list");
        if (!res.ok) return;
        const json = (await res.json()) as FakeMyListContent;
        if (!isMounted) return;
        setData(json);
      } catch {
        setData(null);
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

  if (!data) {
    return (
      <main className={styles.page} aria-label="My list page">
        <div className={styles.loaderWrap}>
          <Loader2 className={styles.loader} aria-hidden />
          <span className="sr-only">Loading</span>
        </div>
      </main>
    );
  }

  const { saved } = data.categories;
  const continueWatching = getContinueWatching();

  return (
    <main className={styles.page} aria-label="My list page">
      <PageTitle>My List</PageTitle>
      <PageSubtitle>
        Your saved titles and where you left off.
      </PageSubtitle>
      {continueWatching.length > 0 && (
        <section
          className={styles.section}
          aria-label="Continue watching"
        >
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
