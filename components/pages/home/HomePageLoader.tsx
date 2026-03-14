"use client";

import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import type { HomepageContent } from "@/lib/content-api";
import { useEffect, useState } from "react";
import CategoryMoviesSkeleton from "./CategoryMoviesSkeleton/CategoryMoviesSkeleton";
import FeaturedSkeleton from "./FeaturedSkeleton/FeaturedSkeleton";
import HomePage from "./HomePage";

const HomePageLoader = () => {
  const [data, setData] = useState<HomepageContent | null>(null);
  const { showToast } = useToast();
  const { isAuthenticated } = useAuth();
  const { getContinueWatching } = useWatchHistory();

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const res = await fetch("/api/homepage");
        if (!res.ok) return;
        const json = (await res.json()) as HomepageContent;
        if (!isMounted) return;
        setData(json);
      } catch {
        console.error("Error loading homepage data");
        showToast("Something went wrong while loading the homepage");
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!data) {
    return (
      <>
        <FeaturedSkeleton />
        <CategoryMoviesSkeleton />
        <CategoryMoviesSkeleton />
        <CategoryMoviesSkeleton />
      </>
    );
  }

  const { trending, sciFi, featured } = data.categories;
  const featuredMovie = featured[0] ?? trending[0];
  const continueWatching = isAuthenticated ? getContinueWatching() : [];

  return (
    <HomePage
      featured={featuredMovie}
      trending={trending}
      sciFi={sciFi}
      continueWatching={continueWatching}
    />
  );
};

export default HomePageLoader;
