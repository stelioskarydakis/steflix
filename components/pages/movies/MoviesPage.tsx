import PageTitle from "@/components/common/PageTitle/PageTitle";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import MoviesList from "./MoviesList/MoviesList";
import SearchFilters from "./SearchFilters/SearchFilters";

const MoviesPage = () => {
  return (
    <main id="movies-main" aria-label="Movies page">
      <SearchFilters />
      <PageTitle>Movies</PageTitle>
      <PageSubtitle>
        Discover a wide range of movies from various genres and years.
      </PageSubtitle>
      <MoviesList />
    </main>
  );
};

export default MoviesPage;
