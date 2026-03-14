"use client";

import {
  ArrowDownNarrowWide,
  ArrowUpNarrowWide,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import { cn } from "@/lib/utils";
import styles from "./SortControls.module.css";

type SortControlsProps = {
  className?: string;
};

const SortControls = ({ className }: SortControlsProps) => {
  const {
    state,
    setSortBy,
    setSortOrder,
    clearFilters,
    hasActiveFilters,
  } = useMoviesFilter();
  const sortBy = state.sortBy;
  const sortOrder = state.sortOrder;

  return (
    <div className={cn(styles.sort, className)}>
      <div className={styles.sortGroup} role="group" aria-label="Sort by year">
        <span className={styles.sortLabel}>Sort by Year</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={sortBy === "year"}
          onClick={() => {
            setSortBy("year");
            setSortOrder(
              sortBy === "year" && sortOrder === "asc" ? "desc" : "asc"
            );
          }}
          aria-label={
            sortBy === "year" && sortOrder === "asc"
              ? "Sort by year ascending (oldest to newest)"
              : "Sort by year descending (newest to oldest)"
          }
          className={styles.sortButton}
        >
          {sortBy === "year" && sortOrder === "asc" ? (
            <>
              <ArrowUpNarrowWide className={styles.sortIcon} />
              <span className={styles.sortButtonLabel}>Asc</span>
            </>
          ) : (
            <>
              <ArrowDownNarrowWide className={styles.sortIcon} />
              <span className={styles.sortButtonLabel}>Desc</span>
            </>
          )}
        </Button>
      </div>

      <div className={styles.sortGroup} role="group" aria-label="Sort by name">
        <span className={styles.sortLabel}>Sort by Name</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={sortBy === "title"}
          onClick={() => {
            setSortBy("title");
            setSortOrder(
              sortBy === "title" && sortOrder === "asc" ? "desc" : "asc"
            );
          }}
          aria-label={
            sortBy === "title" && sortOrder === "asc"
              ? "Sort by name ascending (A to Z)"
              : "Sort by name descending (Z to A)"
          }
          className={styles.sortButton}
        >
          {sortBy === "title" && sortOrder === "asc" ? (
            <>
              <ArrowUpNarrowWide className={styles.sortIcon} />
              <span className={styles.sortButtonLabel}>Asc</span>
            </>
          ) : (
            <>
              <ArrowDownNarrowWide className={styles.sortIcon} />
              <span className={styles.sortButtonLabel}>Desc</span>
            </>
          )}
        </Button>
      </div>

      {hasActiveFilters ? (
        <Tooltip>
          <TooltipTrigger
            type="button"
            className={`${styles.clearFiltersBtn} ${styles.clearFiltersBtnActive}`}
            onClick={clearFilters}
            aria-label="Clear filters"
          >
            <Filter className={styles.clearFiltersIcon} aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="bottom">Clear filters</TooltipContent>
        </Tooltip>
      ) : (
        <button
          type="button"
          className={styles.clearFiltersBtn}
          onClick={clearFilters}
          aria-label="Filters"
          disabled={!hasActiveFilters}
        >
          <Filter className={styles.clearFiltersIcon} aria-hidden />
        </button>
      )}
    </div>
  );
};

export default SortControls;
