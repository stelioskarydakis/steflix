import CategoryMovies from "@/components/pages/home/CategoryMovies/CategoryMovies";
import type { Movie } from "@/types/movie";
import Featured from "./Featured/Featured";

type HomePageProps = {
  featured: Movie;
  trending: Movie[];
  sciFi: Movie[];
};

const HomePage = ({ featured, trending, sciFi }: HomePageProps) => {
  return (
    <>
      <Featured movie={featured} />
      <CategoryMovies type="trending" slides={trending} />
      <CategoryMovies type="continue-watching" />
      <CategoryMovies type="sci-fi" slides={sciFi} />
    </>
  );
};

export default HomePage;
