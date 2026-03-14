"use client";

import { Badge } from "@/components/ui/badge";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import { cn } from "@/lib/utils";
import styles from "./CategoriesOptions.module.css";

const CategoriesOptions = () => {
  const { state, toggleCategory, filterOptions } = useMoviesFilter();
  const selectedCategories = state.categories;
  const filterCategories = filterOptions?.categories ?? [];

  return (
    <div className={styles.categories} aria-label="Filter by categories">
      {filterCategories.map((category) => {
        const isActive = selectedCategories.includes(category);

        return (
          <button
            key={category}
            type="button"
            onClick={() => toggleCategory(category)}
            aria-pressed={isActive}
            className={cn(styles.categoryButton, isActive && styles.categoryButtonActive)}
          >
            <Badge
              variant={isActive ? "active" : "outline"}
              className={cn(styles.categoryBadge, isActive && styles.categoryBadgeActive)}
            >
              {category}
            </Badge>
          </button>
        );
      })}
    </div>
  );
};

export default CategoriesOptions;
