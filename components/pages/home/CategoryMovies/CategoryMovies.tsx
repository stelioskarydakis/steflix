import HorizontalCarousel from "@/components/common/HorizontalCarousel/HorizontalCarousel";
import styles from "./CategoryMovies.module.css";

const CategoryMovies = ({ type }: { type: string }) => {
  return (
    <section className={styles.section} aria-label={type}>
      <HorizontalCarousel type={type} />
    </section>
  );
};

export default CategoryMovies;
