"use client";

import styles from "./PlayerSkeleton.module.css";

const PlayerSkeleton = () => {
  return (
    <main className={styles.page} aria-label="Loading player">
      <header className={styles.header}>
        <div className={styles.skeletonTitle} />
        <div className={styles.skeletonSubtitle} />
      </header>

      <section className={styles.videoSection} aria-label="Video loading">
        <div className={styles.videoSkeleton} />
      </section>

      <section className={styles.metaSection} aria-label="Movie details loading">
        <div className={styles.metaRow} />
        <div className={styles.metaRow} />
        <div className={styles.metaRow} />
      </section>
    </main>
  );
};

export default PlayerSkeleton;

