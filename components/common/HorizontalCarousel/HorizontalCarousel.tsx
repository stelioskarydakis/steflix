"use client";

import { mockAllMovies } from "@/data/mock-content";
import { categoriesNameMapper } from "@/helpers/categories-name-mapper";
import type { PreviewMovieData } from "../PreviewMovie/PreviewMovie";
import type { Movie } from "@/types/movie";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { useId, useMemo, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import PreviewMovie from "../PreviewMovie/PreviewMovie";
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
  slides?: Movie[];
};

const HorizontalCarousel = ({
  options,
  type,
  slides: slidesProp,
}: HorizontalCarouselProps) => {
  const defaultSlides = useMemo(() => mockAllMovies.slice(0, 10), []);
  const slides = slidesProp ?? defaultSlides;
  const sectionTitle = categoriesNameMapper(type);
  const viewportId = useId();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
    ...options,
  });

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMovie, setPreviewMovie] = useState<PreviewMovieData | null>(null);

  const handleItemClick = (movie: Movie) => {
    setPreviewMovie({
      id: movie.id,
      title: movie.title,
      year: movie.year,
      rating: movie.rating,
      thumbnail: movie.thumbnail,
      video_url: movie.video_url,
      description: movie.description,
      tags: movie.genre,
    });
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
              aria-controls={viewportId}
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
              aria-label="Next slide"
              aria-controls={viewportId}
            />
          </div>
        </div>
      </div>
      <div
        className={styles.embla__viewport}
        ref={emblaRef}
        id={viewportId}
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
                <CarouselItem
                  movie={movie}
                  showProgressBar={type === "continue-watching"}
                />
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
