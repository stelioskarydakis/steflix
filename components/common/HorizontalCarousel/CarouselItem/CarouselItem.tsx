"use client";

import Image from "next/image";
import type { mockAllMovies } from "@/data/mock-content";
import styles from "./CarouselItem.module.css";

type Movie = (typeof mockAllMovies)[number];

type CarouselItemProps = {
  movie: Movie;
};

const CarouselItem = ({ movie }: CarouselItemProps) => {
  return (
    <article className={styles.root}>
      <Image
        src={movie.thumbnail}
        alt={movie.title}
        fill
        sizes="(max-width: 768px) 70vw, 25vw"
        className={styles.image}
      />
      <div className={styles.title}>{movie.title}</div>
    </article>
  );
};

export default CarouselItem;

