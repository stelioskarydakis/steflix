"use client";

import YearDropdown from "../YearDropdown/YearDropdown";
import ActorDropdown from "../ActorDropdown/ActorDropdown";
import SortControls from "../SortControls/SortControls";
import styles from "./FiltersPanel.module.css";

type FiltersPanelProps = {
  yearOpen: boolean;
  setYearOpen: (open: boolean) => void;
  actorOpen: boolean;
  setActorOpen: (open: boolean) => void;
  variant: "inline" | "modal";
};

const FiltersPanel = ({
  yearOpen,
  setYearOpen,
  actorOpen,
  setActorOpen,
  variant,
}: FiltersPanelProps) => {
  const yearTriggerId =
    variant === "inline"
      ? "search-filters-year-trigger"
      : "search-filters-modal-year-trigger";
  const actorTriggerId =
    variant === "inline"
      ? "search-filters-cast-trigger"
      : "search-filters-modal-cast-trigger";

  return (
    <div className={variant === "modal" ? styles.rootModal : styles.root}>
      <div className={styles.controls}>
        <div className={styles.dropdownGroup}>
          <YearDropdown
            open={yearOpen}
            onOpenChange={setYearOpen}
            triggerId={yearTriggerId}
          />
          <ActorDropdown
            open={actorOpen}
            onOpenChange={setActorOpen}
            triggerId={actorTriggerId}
          />
        </div>
        <SortControls
          className={variant === "modal" ? styles.sortModal : undefined}
        />
      </div>
    </div>
  );
};

export default FiltersPanel;
