"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PreviewMovie from "@/components/common/PreviewMovie/PreviewMovie";
import type { PreviewMovieData } from "@/components/common/PreviewMovie/PreviewMovie";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import SearchSkeleton from "../SearchSkeleton/SearchSkeleton";
import MoviesListItem from "../MoviesListItem/MoviesListItem";
import styles from "./MoviesList.module.css";

const MoviesList = () => {
  const {
    movies,
    total,
    page,
    totalPages,
    setPage,
    moviesLoading,
    moviesError,
  } = useMoviesFilter();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMovie, setPreviewMovie] = useState<PreviewMovieData | null>(null);

  const handleItemClick = (movie: PreviewMovieData) => {
    setPreviewMovie(movie);
    setPreviewOpen(true);
  };

  const goToPrev = () => setPage(Math.max(1, page - 1));
  const goToNext = () => setPage(Math.min(totalPages, page + 1));

  if (moviesLoading) {
    return <SearchSkeleton />;
  }

  if (movies.length === 0 && !moviesError) {
    return (
      <section
        className={styles.centeredMessage}
        aria-label="No movies found"
        role="status"
        aria-live="polite"
      >
        <p className={styles.empty}>
          No movies match your filters. Try adjusting search or filters.
        </p>
      </section>
    );
  }

  if (movies.length === 0 && moviesError) {
    return (
      <section
        className={styles.centeredMessage}
        aria-label="Error loading movies"
        role="alert"
        aria-live="assertive"
      >
        <p className={styles.error}>{moviesError}</p>
      </section>
    );
  }

  return (
    <>
      {moviesError && (
        <div className={styles.errorBanner} role="alert">
          {moviesError}
        </div>
      )}
      <section
        className={styles.list}
        aria-label={`Movie results, showing ${movies.length} of ${total} movies`}
        role="list"
      >
        {movies.map((movie) => (
          <div key={movie.id} className={styles.item} role="listitem">
            <MoviesListItem movie={movie} onClick={handleItemClick} />
          </div>
        ))}
      </section>

      <nav
        className={styles.pagination}
        aria-label={`Movies list pagination, page ${page} of ${totalPages}`}
      >
        <span className={styles.paginationSrOnly}>
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className={styles.pageButton}
          onClick={goToPrev}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft className={styles.arrow} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            className={`${styles.pageButton} ${page === pageNum ? styles.pageButtonActive : ""}`}
            onClick={() => setPage(pageNum)}
            aria-label={`Page ${pageNum}`}
            aria-current={page === pageNum ? "page" : undefined}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          className={styles.pageButton}
          onClick={goToNext}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          <ChevronRight className={styles.arrow} />
        </button>
      </nav>

      {previewMovie && (
        <PreviewMovie
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          movie={previewMovie}
        />
      )}
    </>
  );
};

export default MoviesList;
