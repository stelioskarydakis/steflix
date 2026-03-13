"use client";

import type { EmblaCarouselType } from "embla-carousel";
import { ComponentPropsWithRef, useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./ArrowButtons.module.css";

type UsePrevNextButtonsType = {
  prevBtnDisabled: boolean;
  nextBtnDisabled: boolean;
  onPrevButtonClick: () => void;
  onNextButtonClick: () => void;
};

export const usePrevNextButtons = (
  emblaApi: EmblaCarouselType | undefined,
): UsePrevNextButtonsType => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onPrevButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const onNextButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setPrevBtnDisabled(!api.canScrollPrev());
    setNextBtnDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  };
};

type ButtonProps = ComponentPropsWithRef<"button">;

export const PrevButton = (props: ButtonProps) => {
  const { children, disabled, ...restProps } = props;

  const className = [
    styles.button,
    disabled ? styles.buttonDisabled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={className} type="button" {...restProps}>
      <ChevronLeft className={styles.icon} aria-hidden />
      {children}
    </button>
  );
};

export const NextButton = (props: ButtonProps) => {
  const { children, disabled, ...restProps } = props;

  const className = [
    styles.button,
    disabled ? styles.buttonDisabled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={className} type="button" {...restProps}>
      <ChevronRight className={styles.icon} aria-hidden />
      {children}
    </button>
  );
};

