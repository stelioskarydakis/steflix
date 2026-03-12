import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./CategoryMovies.module.css";

const CategoryMovies = ({ type }: { type: string }) => {
  return (
    <section className={styles.section} aria-label={type}>
      <SectionTitle title={type} />
    </section>
  );
};

export default CategoryMovies;
