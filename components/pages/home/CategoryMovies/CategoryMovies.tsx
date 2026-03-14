import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import type { Movie } from "@/types/movie";
import styles from "./CategoryMovies.module.css";

type CategoryMoviesProps = {
  type: string;
  slides?: Movie[];
};

const CategoryMovies = ({ type, slides }: CategoryMoviesProps) => {
  return (
    <section className={styles.section} aria-label={type}>
      <HorizontalCarousel type={type} slides={slides} />
    </section>
  );
};

export default CategoryMovies;
