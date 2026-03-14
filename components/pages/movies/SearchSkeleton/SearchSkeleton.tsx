import styles from "./SearchSkeleton.module.css";

const SKELETON_COUNT = 8;

const SearchSkeleton = () => {
  return (
    <section
      className={styles.list}
      aria-busy="true"
      aria-label="Loading movies"
      role="status"
      aria-live="polite"
    >
      {Array.from({ length: SKELETON_COUNT }, (_, i) => (
        <div key={i} className={styles.item} role="presentation">
          <div className={styles.skeletonCard} />
        </div>
      ))}
    </section>
  );
};

export default SearchSkeleton;
