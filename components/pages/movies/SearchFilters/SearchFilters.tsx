"use client";

import { useState } from "react";
import CategoriesOptions from "../CategoriesOptions/CategoriesOptions";
import SearchInput from "./SearchInput/SearchInput";
import FiltersPanel from "./FiltersPanel/FiltersPanel";
import MobileFiltersRow from "./MobileFiltersRow/MobileFiltersRow";
import styles from "./SearchFilters.module.css";

const SearchFilters = () => {
  const [yearOpen, setYearOpen] = useState(false);
  const [actorOpen, setActorOpen] = useState(false);
  const [modalYearOpen, setModalYearOpen] = useState(false);
  const [modalActorOpen, setModalActorOpen] = useState(false);

  return (
    <section className={styles.filters} aria-label="Search and filter movies">
      <div className={styles.filtersHeader}>
        <div className={styles.filtersHeaderRow}>
          <SearchInput />
          <div className={styles.inlineFilters}>
            <FiltersPanel
              yearOpen={yearOpen}
              setYearOpen={setYearOpen}
              actorOpen={actorOpen}
              setActorOpen={setActorOpen}
              variant="inline"
            />
          </div>
          <MobileFiltersRow
            modalYearOpen={modalYearOpen}
            setModalYearOpen={setModalYearOpen}
            modalActorOpen={modalActorOpen}
            setModalActorOpen={setModalActorOpen}
          />
        </div>
      </div>
      <div className={styles.filtersBody}>
        <CategoriesOptions />
      </div>
    </section>
  );
};

export default SearchFilters;
