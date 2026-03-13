"use client";

import { categoriesNameMapper } from "@/helpers/categories-name-mapper";
import styles from "./HorizontalCarousel.module.css";

type HorizontalCarouselSkeletonProps = {
  type?: string;
};

const HorizontalCarouselSkeleton = ({
  type = "loading",
}: HorizontalCarouselSkeletonProps) => {
  const sectionTitle = categoriesNameMapper(type);
  const items = Array.from({ length: 8 });

  return (
    <div
      className={styles.embla}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${sectionTitle} loading`}
    >
      <div className={styles.embla__header}>
        <div className={styles.skeletonTitleWrapper}>
          <div className={styles.skeletonTitle} />
        </div>
        <div className={styles.embla__controls}>
          <div className={styles.embla__buttons}>
            <div className={styles.skeletonButton} />
            <div className={styles.skeletonButton} />
          </div>
        </div>
      </div>
      <div className={styles.embla__viewport}>
        <div className={styles.embla__container}>
          {items.map((_, index) => (
            <div
              className={styles.embla__slide}
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`Loading slide ${index + 1} of ${items.length}`}
            >
              <div className={styles.skeletonSlide} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalCarouselSkeleton;
