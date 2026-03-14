import CategoryMovies from "@/components/pages/home/CategoryMovies/CategoryMovies";
import type { Movie } from "@/types/movie";
import Featured from "./Featured/Featured";

type HomePageProps = {
  featured: Movie;
  trending: Movie[];
  sciFi: Movie[];
  continueWatching?: Movie[];
};

const HomePage = ({ featured, trending, sciFi, continueWatching = [] }: HomePageProps) => {
  return (
    <>
      <Featured movie={featured} />
      <CategoryMovies type="trending" slides={trending} />
      {continueWatching.length > 0 && (
        <CategoryMovies type="continue-watching" slides={continueWatching} />
      )}
      <CategoryMovies type="sci-fi" slides={sciFi} />
    </>
  );
};

export default HomePage;
