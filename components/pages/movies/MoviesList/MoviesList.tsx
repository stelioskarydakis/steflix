"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { mockAllMovies } from "@/data/mock-content";
import PreviewMovie from "@/components/common/PreviewMovie/PreviewMovie";
import type { PreviewMovieData } from "@/components/common/PreviewMovie/PreviewMovie";
import MoviesListItem from "../MoviesListItem/MoviesListItem";
import styles from "./MoviesList.module.css";

const PAGE_SIZE = 8;
const TOTAL_PAGES = Math.ceil(mockAllMovies.length / PAGE_SIZE);

const MoviesList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMovie, setPreviewMovie] = useState<PreviewMovieData | null>(null);

  const movies = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return mockAllMovies.slice(start, start + PAGE_SIZE);
  }, [currentPage]);

  const handleItemClick = (movie: PreviewMovieData) => {
    setPreviewMovie(movie);
    setPreviewOpen(true);
  };

  const goToPrev = () => {
    setCurrentPage((p) => Math.max(1, p - 1));
  };

  const goToNext = () => {
    setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1));
  };

  return (
    <>
      <section
        className={styles.list}
        aria-label={`Movie results, showing ${movies.length} of ${mockAllMovies.length} movies`}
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
        aria-label={`Movies list pagination, page ${currentPage} of ${TOTAL_PAGES}`}
      >
        <span className={styles.paginationSrOnly}>
          Page {currentPage} of {TOTAL_PAGES}
        </span>
        <button
          type="button"
          className={styles.pageButton}
          onClick={goToPrev}
          disabled={currentPage <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft className={styles.arrow} />
        </button>

        {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            className={`${styles.pageButton} ${currentPage === pageNum ? styles.pageButtonActive : ""}`}
            onClick={() => setCurrentPage(pageNum)}
            aria-label={`Page ${pageNum}`}
            aria-current={currentPage === pageNum ? "page" : undefined}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          className={styles.pageButton}
          onClick={goToNext}
          disabled={currentPage >= TOTAL_PAGES}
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
