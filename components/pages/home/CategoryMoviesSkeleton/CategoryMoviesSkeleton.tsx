import HorizontalCarouselSkeleton from "@/components/common/HorizontalCarousel/HorizontalCarouselSkeleton";
import styles from "./CategoryMoviesSkeleton.module.css";

const CategoryMoviesSkeleton = () => {
  return (
    <section className={styles.section} aria-label="Category loading">
      <HorizontalCarouselSkeleton />
    </section>
  );
};
export default CategoryMoviesSkeleton;
