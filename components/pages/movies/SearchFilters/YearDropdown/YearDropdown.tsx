"use client";

import { ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import styles from "./YearDropdown.module.css";

type YearDropdownProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerId: string;
};

const YearDropdown = ({ open, onOpenChange, triggerId }: YearDropdownProps) => {
  const { state, setYear, filterOptions } = useMoviesFilter();
  const year = state.year;
  const filterYears = filterOptions?.years ?? [];

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        id={triggerId}
        className={`${styles.trigger} ${styles.triggerYear}`}
        aria-label="Filter by year"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={styles.triggerLabel}>
          {year === "" ? "All years" : year}
        </span>
        <ChevronDown className={styles.chevron} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={`${styles.content} ${styles.contentYear}`}
      >
        <div className={styles.list} role="listbox" aria-label="Year">
          <button
            type="button"
            role="option"
            className={styles.option}
            onClick={() => {
              setYear("");
              onOpenChange(false);
            }}
            aria-selected={year === ""}
          >
            <span className={styles.optionLabel}>All years</span>
          </button>
          {filterYears.map((y) => (
            <button
              key={y}
              type="button"
              role="option"
              className={styles.option}
              onClick={() => {
                setYear(String(y));
                onOpenChange(false);
              }}
              aria-selected={year === String(y)}
            >
              <span className={styles.optionLabel}>{y}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default YearDropdown;
