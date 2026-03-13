"use client";

import styles from "./FeaturedSkeleton.module.css";

const FeaturedSkeleton = () => {
  return (
    <section className={styles.section} aria-label="Featured loading">
      <div className={styles.skeletonBackground} />
      <div className={styles.overlay} aria-hidden />
      <div className={styles.content}>
        <div className={styles.skeletonPageTitle} />
        <div className={styles.skeletonTitle} />
        <div className={styles.skeletonDescription} />
        <div className={styles.skeletonDescription} />
        <div className={styles.skeletonActions}>
          <div className={styles.skeletonButton} />
          <div className={styles.skeletonButtonSecondary} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedSkeleton;

