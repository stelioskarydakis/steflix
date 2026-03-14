import PageTitle from "@/components/common/PageTitle/PageTitle";
import PageSubtitle from "@/components/common/PageSubtitle/PageSubtitle";
import { MoviesFilterProvider } from "@/contexts/MoviesFilterContext";
import MoviesList from "./MoviesList/MoviesList";
import SearchFilters from "./SearchFilters/SearchFilters";

const MoviesPage = () => {
  return (
    <MoviesFilterProvider>
      <main id="movies-main" role="main" aria-labelledby="movies-page-title" aria-describedby="movies-page-description">
        <SearchFilters />
        <PageTitle id="movies-page-title">Movies</PageTitle>
        <PageSubtitle id="movies-page-description">
          Discover a wide range of movies from various genres and years.
        </PageSubtitle>
        <MoviesList />
      </main>
    </MoviesFilterProvider>
  );
};

export default MoviesPage;
