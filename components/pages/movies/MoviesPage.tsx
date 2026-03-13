import MoviesList from "./MoviesList/MoviesList";
import styles from "./MoviesPage.module.css";
import SearchFilters from "./SearchFilters/SearchFilters";

const MoviesPage = () => {
  return (
    <main id="movies-main" aria-label="Movies page">
      <SearchFilters />
      <h1 className={styles.pageTitle}>Movies</h1>
      <p className={styles.pageDescription}>
        Discover a wide range of movies from various genres and years.
      </p>
      <MoviesList />
    </main>
  );
};

export default MoviesPage;
