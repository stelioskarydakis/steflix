"use client";

import { ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import styles from "./ActorDropdown.module.css";

type ActorDropdownProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerId: string;
};

const ActorDropdown = ({ open, onOpenChange, triggerId }: ActorDropdownProps) => {
  const { state, setActor, filterOptions } = useMoviesFilter();
  const actor = state.actor;
  const filterActors = filterOptions?.actors ?? [];

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        id={triggerId}
        className={`${styles.trigger} ${styles.triggerCast}`}
        aria-label="Filter by cast member"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={styles.triggerLabel}>
          {actor === "" ? "All cast" : actor}
        </span>
        <ChevronDown className={styles.chevron} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={`${styles.content} ${styles.contentCast}`}
      >
        <div className={styles.list} role="listbox" aria-label="Cast member">
          <button
            type="button"
            role="option"
            className={styles.option}
            onClick={() => {
              setActor("");
              onOpenChange(false);
            }}
            aria-selected={actor === ""}
          >
            <span className={styles.optionLabel}>All cast</span>
          </button>
          {filterActors.map((name) => (
            <button
              key={name}
              type="button"
              role="option"
              className={styles.option}
              onClick={() => {
                setActor(name);
                onOpenChange(false);
              }}
              aria-selected={actor === name}
            >
              <span className={styles.optionLabel}>{name}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ActorDropdown;
