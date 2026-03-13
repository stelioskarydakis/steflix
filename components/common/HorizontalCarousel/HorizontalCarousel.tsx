"use client";

import { mockAllMovies } from "@/data/mock-content";
import { categoriesNameMapper } from "@/helpers/categories-name-mapper";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { useMemo, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import PreviewMovie from "../PreviewMovie/PreviewMovie";
import type { PreviewMovieData } from "../PreviewMovie/PreviewMovie";
import {
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from "./ArrowButtons/ArrowButtons";
import CarouselItem from "./CarouselItem/CarouselItem";
import styles from "./HorizontalCarousel.module.css";

type HorizontalCarouselProps = {
  options?: EmblaOptionsType;
  type: string;
};

const HorizontalCarousel = ({ options, type }: HorizontalCarouselProps) => {
  const slides = useMemo(() => mockAllMovies.slice(0, 10), []);
  const sectionTitle = categoriesNameMapper(type);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
    ...options,
  });

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMovie, setPreviewMovie] = useState<PreviewMovieData | null>(null);

  const handleItemClick = (movie: PreviewMovieData) => {
    setPreviewMovie(movie);
    setPreviewOpen(true);
  };

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <div
      className={styles.embla}
      role="region"
      aria-roledescription="carousel"
      aria-label={sectionTitle}
    >
      <div className={styles.embla__header}>
        <SectionTitle title={sectionTitle} />
        <div className={styles.embla__controls}>
          <div className={styles.embla__buttons}>
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
              aria-label="Previous slide"
              aria-controls="horizontal-carousel-viewport"
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
              aria-label="Next slide"
              aria-controls="horizontal-carousel-viewport"
            />
          </div>
        </div>
      </div>
      <div
        className={styles.embla__viewport}
        ref={emblaRef}
        id="horizontal-carousel-viewport"
      >
        <div className={styles.embla__container}>
          {slides.map((movie, index) => (
            <div
              className={styles.embla__slide}
              key={movie.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${movie.title}, slide ${index + 1} of ${slides.length}`}
            >
              <button
                type="button"
                className={styles.embla__slideButton}
                onClick={() => handleItemClick(movie)}
              >
                <CarouselItem movie={movie} />
              </button>
            </div>
          ))}
        </div>
      </div>
      {previewMovie && (
        <PreviewMovie
          open={previewOpen}
          onOpenChange={setPreviewOpen}
          movie={previewMovie}
        />
      )}
    </div>
  );
};

export default HorizontalCarousel;
