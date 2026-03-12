import CategoryMovies from "@/components/common/CategoryMovies/CategoryMovies";
import Featured from "./Featured/Featured";

const HomePage = () => {
  return (
    <>
      <Featured />
      <CategoryMovies type="trending" />
      <CategoryMovies type="continue-watching" />
      <CategoryMovies type="sci-fi" />
    </>
  );
};

export default HomePage;
