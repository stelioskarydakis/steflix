import { Suspense } from "react";
import MoviesPage from "@/components/pages/movies/MoviesPage";

const MoviesRoute = () => {
  return (
    <Suspense fallback={<div aria-busy="true" aria-live="polite">Loading movies…</div>}>
      <MoviesPage />
    </Suspense>
  );
};

export default MoviesRoute;
