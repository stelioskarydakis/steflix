"use client";

import { useToast } from "@/context/ToastContext";
import type { HomepageContent } from "@/lib/content-api";
import { useEffect, useState } from "react";
import CategoryMoviesSkeleton from "./CategoryMoviesSkeleton/CategoryMoviesSkeleton";
import FeaturedSkeleton from "./FeaturedSkeleton/FeaturedSkeleton";
import HomePage from "./HomePage";

const HomePageLoader = () => {
  const [data, setData] = useState<HomepageContent | null>(null);
  const { showToast } = useToast();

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

  const { trending, sciFi, featured, continueWatching } = data.categories;
  const featuredMovie = featured[0] ?? trending[0];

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
