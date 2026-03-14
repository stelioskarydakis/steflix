"use client";

import { Filter } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import FiltersModal from "../../FiltersModal/FiltersModal";
import FiltersPanel from "../FiltersPanel/FiltersPanel";
import styles from "./MobileFiltersRow.module.css";

type MobileFiltersRowProps = {
  modalYearOpen: boolean;
  setModalYearOpen: (open: boolean) => void;
  modalActorOpen: boolean;
  setModalActorOpen: (open: boolean) => void;
};

const MobileFiltersRow = ({
  modalYearOpen,
  setModalYearOpen,
  modalActorOpen,
  setModalActorOpen,
}: MobileFiltersRowProps) => {
  const { hasActiveFilters, clearFilters } = useMoviesFilter();

  return (
    <div className={styles.row}>
      <div className={styles.modalWrap}>
        <FiltersModal>
          <div className={styles.modalInner}>
            <FiltersPanel
              yearOpen={modalYearOpen}
              setYearOpen={setModalYearOpen}
              actorOpen={modalActorOpen}
              setActorOpen={setModalActorOpen}
              variant="modal"
            />
          </div>
        </FiltersModal>
      </div>
      {hasActiveFilters ? (
        <Tooltip>
          <TooltipTrigger
            type="button"
            className={`${styles.clearFiltersBtn} ${styles.clearFiltersBtnActive}`}
            onClick={clearFilters}
            aria-label="Clear filters"
            disabled={!hasActiveFilters}
          >
            <Filter className={styles.clearFiltersIcon} aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="bottom">Clear filters</TooltipContent>
        </Tooltip>
      ) : (
        <button
          type="button"
          className={styles.clearFiltersBtn}
          onClick={clearFilters}
          aria-label="Filters"
          disabled={!hasActiveFilters}
        >
          <Filter className={styles.clearFiltersIcon} aria-hidden />
        </button>
      )}
    </div>
  );
};

export default MobileFiltersRow;
